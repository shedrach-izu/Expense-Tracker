import express from "express";
import { getMonthlyBudgetSummary, createMonthlyBudget } from "../controllers/budget_controller.js";

const budgetRouter = express.Router();

budgetRouter.post("/create-budget", createMonthlyBudget);
budgetRouter.get("/summary", getMonthlyBudgetSummary);

export default budgetRouter;
