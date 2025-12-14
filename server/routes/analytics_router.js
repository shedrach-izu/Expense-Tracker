import express from "express";
import {
  getPieChartData,
  getBarChartData,
  getLineChartData,
  getTopFiveExpenses
} from "../controllers/analytics_controller.js";

const analyticsRouter = express.Router();

analyticsRouter.get("/pie", getPieChartData);
analyticsRouter.get("/bar", getBarChartData);
analyticsRouter.get("/line", getLineChartData);
analyticsRouter.get("/top", getTopFiveExpenses);

export default analyticsRouter;
