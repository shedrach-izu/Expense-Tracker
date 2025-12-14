import mongoose from "mongoose";

const monthlyBudgetSchema = new mongoose.Schema({
  month: {
    type: Number, // 1 - 12
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  budgets: [
    {
      category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
        required: true
      },
      amount: {
        type: Number,
        required: true
      }
    }
  ],
}, { timestamps: true });

export default mongoose.model("MonthlyBudget", monthlyBudgetSchema);
