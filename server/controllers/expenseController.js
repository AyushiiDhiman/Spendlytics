import Expense from "../models/Expense.js";

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ workspace: req.workspaceId }).sort({ date: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: "Could not fetch expenses", error: error.message });
  }
};

export const addExpense = async (req, res) => {
  try {
    const { title, amount, category, categorySource, notes, date } = req.body;

    if (!title || amount === undefined || amount === "") {
      return res.status(400).json({ message: "Title and amount are required" });
    }
    if (!Number.isFinite(Number(amount)) || Number(amount) < 0) {
      return res.status(400).json({ message: "Amount must be a non-negative number" });
    }

    const expense = await Expense.create({
      workspace: req.workspaceId,
      title,
      amount: Number(amount),
      category: category || "Others",
      categorySource: categorySource || "manual",
      notes,
      date: date || Date.now(),
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: "Could not add expense", error: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const result = await Expense.deleteOne({ _id: req.params.id, workspace: req.workspaceId });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.json({ message: "Expense deleted", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Could not delete expense", error: error.message });
  }
};

export const getSummary = async (req, res) => {
  try {
    const expenses = await Expense.find({ workspace: req.workspaceId });

    const totalAmount = expenses.reduce((sum, e) => sum + e.amount, 0);
    const byCategory = {};
    const byMonth = {};
    for (const e of expenses) {
      byCategory[e.category] = (byCategory[e.category] || 0) + e.amount;
      const key = new Date(e.date).toISOString().slice(0, 7); // YYYY-MM
      byMonth[key] = (byMonth[key] || 0) + e.amount;
    }

    res.json({ totalAmount, totalCount: expenses.length, byCategory, byMonth });
  } catch (error) {
    res.status(500).json({ message: "Could not compute summary", error: error.message });
  }
};
