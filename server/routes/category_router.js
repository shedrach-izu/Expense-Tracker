import express from "express";
import {
  createCategory,
  fetchCategories,
  updateCategory,
  deleteCategory
} from "../controllers/category_controller.js";

const categoryRouter = express.Router();

categoryRouter.post("/create", createCategory);
categoryRouter.get("/all", fetchCategories);
categoryRouter.put("/update/:id", updateCategory);
categoryRouter.delete("/delete/:id", deleteCategory);

export default categoryRouter;
