import Expense from "../models/expense_schema.js";

// CREATE EXPENSE
export const createExpense = async (req, res) => {
  try {
    const { type, amount, description, category, date, tag, note } = req.body;

    // VALIDATION
    if (!type) return res.status(400).json({ success: false, message: "Type is required" });
    if (!amount) return res.status(400).json({ success: false, message: "Amount is required" });
    if (!description) return res.status(400).json({ success: false, message: "Description is required" });
    if (!category) return res.status(400).json({ success: false, message: "Category is required" });

    const expense = await Expense.create({
      type,
      amount,
      description,
      category,   // ObjectId reference
      date,
      tag,
      note
    });

    res.status(201).json({ success: true, data: expense });

  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// FETCH ALL EXPENSES
export const fetchAllExpenses = async (req, res) => {
  try {
    //const allExpenses = await Expense.find().populate("category");
    const allExpenses = await Expense.find()

    res.status(200).json({ success: true, data: allExpenses });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// FETCH EXPENSES BY TYPE
export const fetchExpensesByType = async (req, res) => {
  try {
    const { type } = req.query;

    if (!type) return res.status(400).json({ success: false, message: "Type is required" });

    const expenses = await Expense.find({ type }).populate("category");

    res.status(200).json({ success: true, data: expenses });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE EXPENSE
export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) return res.status(400).json({ success: false, message: "Expense ID is required" });

    const updatedExpense = await Expense.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedExpense) {
      return res.status(404).json({ success: false, message: "Expense not found" });
    }

    res.status(200).json({ success: true, data: updatedExpense });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE EXPENSE
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    await Expense.findByIdAndDelete(id);

    res.status(200).json({ success: true, message: "Expense deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};
