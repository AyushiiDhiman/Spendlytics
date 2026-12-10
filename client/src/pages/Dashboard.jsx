import { useEffect, useState, useCallback, useRef } from "react";
import { expenseAPI, errorMessage } from "../services/api";
import StatCards from "../components/StatCards";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import ExpenseChart from "../components/ExpenseChart";
import AIInsights from "../components/AIInsights";

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ totalAmount: 0, byCategory: {}, byMonth: {} });
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [category, setCategory] = useState("All");
  const [version, setVersion] = useState(0);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  const loadData = useCallback(async () => {
    try {
      const [expensesRes, summaryRes] = await Promise.all([expenseAPI.list(), expenseAPI.summary()]);
      setExpenses(expensesRes.data);
      setSummary(summaryRes.data);
      setLoadError("");
      setVersion((v) => v + 1);
    } catch (err) {
      setLoadError(errorMessage(err, "Could not load your expenses."));
    }
  }, []);

  useEffect(() => {
    loadData().finally(() => setLoading(false));
  }, [loadData]);

  const showToast = (t) => {
    clearTimeout(toastTimer.current);
    setToast(t);
    toastTimer.current = setTimeout(() => setToast(null), 6000);
  };

  const handleAdded = async () => {
    await loadData();
    showToast({ text: "Expense added" });
  };

  const handleDelete = async (expense) => {
    try {
      await expenseAPI.remove(expense._id);
      await loadData();
      showToast({
        text: `Deleted “${expense.title}”`,
        undo: async () => {
          const { _id, ...rest } = expense;
          await expenseAPI.add({ title: rest.title, amount: rest.amount, category: rest.category, categorySource: rest.categorySource, notes: rest.notes, date: rest.date });
          await loadData();
          showToast({ text: "Restored" });
        },
      });
    } catch (err) {
      showToast({ text: errorMessage(err, "Could not delete expense.") });
    }
  };

  return (
    <div className="container">
      <header className="topbar glass">
        <div className="brand">Spend<span>lytics</span></div>
        <span className="muted tagline">Your money, at a glance</span>
      </header>

      {loadError && (
        <div className="banner">
          <span>{loadError}</span>
          <button className="btn btn-glass" onClick={() => { setLoading(true); loadData().finally(() => setLoading(false)); }}>Retry</button>
        </div>
      )}

      <StatCards expenses={expenses} summary={summary} />
      <AIInsights refreshKey={version} />

      <div className="grid-2">
        <ExpenseForm onAdded={handleAdded} />
        <ExpenseChart byCategory={summary.byCategory} byMonth={summary.byMonth} activeCategory={category} onPickCategory={setCategory} />
      </div>

      {loading ? (
        <div className="glass skeleton">Loading your expenses…</div>
      ) : (
        <ExpenseList expenses={expenses} onDelete={handleDelete} category={category} onCategory={setCategory} />
      )}

      {toast && (
        <div className="toast glass" role="status">
          <span>{toast.text}</span>
          {toast.undo && (
            <button className="toast-undo" onClick={() => { const u = toast.undo; setToast(null); u(); }}>Undo</button>
          )}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
