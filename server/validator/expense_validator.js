import z from "zod";

export const validateExpense = z.object(
    type = z.string,
    amount = z.number,
    description = z.string,
    category = z.string,
    date = z.date,
    tag = z.string,
    note = z.string
)