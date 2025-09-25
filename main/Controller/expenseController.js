const expenseModel = require("../models/expenseModel");


const InsertExpense = async (req, res) => {
  try {
    const data = new expenseModel(req.body);
    const result = await data.save();
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: "Error inserting expense", error: err });
  }
};


const UpdateExpense = async (req, res) => {
  try {
    const expense = await expenseModel.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "No record found" });
    }
    const result = await expenseModel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ message: "Error updating expense", error: err });
  }
};
const getExpenseById = async (req, res) => {
  try {
    const expense = await expenseModel.findById(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.status(200).json(expense);
  } catch (err) {
    res.status(500).json({ message: "Error fetching expense", error: err });
  }
};




const delExpense = async (req, res) => {
  try {
    const expense = await expenseModel.findByIdAndDelete(req.params.id);
    if (!expense) {
      return res.status(404).json({ message: "Record not found" });
    }
    res.status(200).json({ message: "Record deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting expense", error: err });
  }
};
const getExpenses = async (req, res) => {
  try {
    const { query } = req.query; 
    let filter = {};

    if (query) {
      filter = {
        $or: [
          { title: { $regex: query, $options: "i" } },
          { category: { $regex: query, $options: "i" } },
        ],
      };
    }

    const expenses = await expenseModel.find(filter).sort({ date: -1 });
    res.status(200).json(expenses);
  } catch (err) {
    res.status(500).json({ message: "Error fetching expenses", error: err });
  }
};

module.exports = { InsertExpense, UpdateExpense, delExpense ,getExpenses,getExpenseById};
