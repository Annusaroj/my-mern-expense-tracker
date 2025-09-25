const express = require("express");
const {InsertExpense,UpdateExpense,delExpense,getExpenses,getExpenseById} = require("../Controller/expenseController");

const router = express.Router();
router.get("/", getExpenses);
router.get("/:id", getExpenseById);
router.post("/", InsertExpense);
router.put("/:id", UpdateExpense);
router.delete("/:id", delExpense);

module.exports = router;
