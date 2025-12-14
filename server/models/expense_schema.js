import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
    type: {
        type: String,
        //required: true,
        enum: ["Income", "Expense"]
    },
    amount: {
        type: Number,
        //required: true,
        default: 0
    },
    description: {
        type: String,
        //required: true,
    },
    category: {
        type: String,
        // type: mongoose.Schema.Types.ObjectId,
        // ref: "Category",
        //required: true,
    },
    date: {
        type: Date,
        default: Date.now
    },
    tag: {
        type: [String],
        default: []
    },
    note: {
        type: String,
    }
}, {timestamps: true});

const Expense = mongoose.model("Expense", expenseSchema);
export default Expense;