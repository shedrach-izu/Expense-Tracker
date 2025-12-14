import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import mongoose from "mongoose";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.js";

import expenseRoutes from "./routes/expense_route.js";
// import other routers here
import categoryRouter from "./routes/category_router.js";
import analyticsRouter from "./routes/analytics_router.js";
import budgetRouter from "./routes/budget_route.js";

const app = express();
const PORT = process.env.PORT || 9000;

app.use(express.json());
app.use(cors());

// Routers
app.use("/api/expenses", expenseRoutes);
app.use("/api/category", categoryRouter);
app.use("/api/analytics", analyticsRouter);
app.use("/api/budget", budgetRouter);

// Swagger
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
