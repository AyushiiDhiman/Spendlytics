import express from "express";
import { categorizeExpense, getInsights } from "../controllers/aiController.js";
import { workspace } from "../middleware/workspace.js";

const router = express.Router();

router.use(workspace);

router.post("/categorize", categorizeExpense);
router.get("/insights", getInsights);

export default router;
