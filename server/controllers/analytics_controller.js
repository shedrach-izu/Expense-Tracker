import Expense from "../models/expense_schema.js";

// Pie chart
export const getPieChartData = async (req, res) => {
  try {
    const data = await Expense.aggregate([
      { $group: { _id: "$category", value: { $sum: "$amount" } }},
      { $project: { name: "$_id", value: 1, _id: 0 }}
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Bar chart
export const getBarChartData = async (req, res) => {
  try {
    const data = await Expense.aggregate([
      { $group: { _id: "$category", amount: { $sum: "$amount" } }},
      { $project: { category: "$_id", amount: 1, _id: 0 }}
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Line chart (daily spending)
export const getLineChartData = async (req, res) => {
  try {
    const data = await Expense.aggregate([
      { 
        $group: { 
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$date" }},
          amount: { $sum: "$amount" }
        }
      },
      { $project: { date: "$_id", amount: 1, _id: 0 }},
      { $sort: { date: 1 }}
    ]);

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Top 5 expenses
export const getTopFiveExpenses = async (req, res) => {
  try {
    const data = await Expense.find({})
      .sort({ amount: -1 })
      .limit(5)
      .select("description amount category");

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
