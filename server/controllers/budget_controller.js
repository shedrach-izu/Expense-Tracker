import MonthlyBudget from "../models/monthly_budget_schema.js";
import Expense from "../models/expense_schema.js";
import Category from "../models/category_schema.js";


export const createMonthlyBudget = async (req, res) => {
  try {
    const { month, year, budgets } = req.body;

    if (!month || !year) {
      return res.status(400).json({ message: "Month and year are required" });
    }

    // Check if budget already exists
    const existing = await MonthlyBudget.findOne({ month, year });
    if (existing) {
      return res.status(400).json({ message: "Budget already exists for this month" });
    }

    let finalBudgets = budgets;

    // If no budgets provided → generate defaults (optional)
    if (!budgets || budgets.length === 0) {
      const categories = await Category.find();
      finalBudgets = categories.map(cat => ({
        category: cat._id,
        amount: 500   // Default amount
      }));
    }

    const newBudget = new MonthlyBudget({
      month,
      year,
      budgets: finalBudgets,
    });

    await newBudget.save();

    res.status(201).json({
      message: "Monthly budget created",
      budget: newBudget
    });

  } catch (error) {
    console.error("Create budget error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMonthlyBudgetSummary = async (req, res) => {
  try {
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({ message: "Month and year are required" });
    }

    // Get budget for that month
    const monthlyBudget = await MonthlyBudget.findOne({ month, year }).populate("budgets.category");

    if (!monthlyBudget) {
      return res.status(404).json({ message: "No budget found for this month" });
    }

    // Date range for filtering expenses
    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 0, 23, 59, 59);

    // Fetch all expenses for that month
    const expenses = await Expense.aggregate([
      {
        $match: {
          date: { $gte: startDate, $lte: endDate }
        }
      },
      {
        $group: {
          _id: "$category",
          totalSpent: { $sum: "$amount" }
        }
      }
    ]);

    // Convert to map for easy lookup
    const expenseMap = {};
    expenses.forEach((e) => {
      expenseMap[e._id?.toString()] = e.totalSpent;
    });

    // Build summary result
    const summary = monthlyBudget.budgets.map((b) => {
      const categoryId = b.category._id.toString();
      const spent = expenseMap[categoryId] || 0;

      return {
        category: b.category.name,
        icon: b.category.icon,
        budget: b.amount,
        spent,
        remaining: b.amount - spent
      };
    });

    res.json({
      month,
      year,
      summary
    });

  } catch (error) {
    console.log("Budget summary error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
