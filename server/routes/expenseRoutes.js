import express from "express";
import { getExpenses, addExpense, deleteExpense, getSummary } from "../controllers/expenseController.js";
import { workspace } from "../middleware/workspace.js";

const router = express.Router();

router.use(workspace);

router.get("/", getExpenses);
router.post("/", addExpense);
router.delete("/:id", deleteExpense);
router.get("/summary", getSummary);

export default router;
