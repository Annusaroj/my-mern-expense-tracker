import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ExpenseAdd = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    amount: "",
    paymentMethod: "",
    date: "",
    note: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/expense", formData);
      alert("Expense added successfully");
      navigate("/home"); 
    } catch (err) {
      console.error(err);
      alert("Error adding expense");
    }
  };

  return (
    <div className="container mt-5 pt-5">
      <div className="card shadow p-4">
        <h3 className="mb-4">Add Expense</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Title"
            className="form-control mb-2"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            className="form-control mb-2"
            value={formData.category}
            onChange={handleChange}
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            className="form-control mb-2"
            value={formData.amount}
            onChange={handleChange}
            required
          />
          <select
            name="paymentMethod"
            className="form-select mb-2"
            value={formData.paymentMethod}
            onChange={handleChange}
          >
            <option value="">Select Payment Method</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="UPI">UPI</option>
          </select>
          <input
            type="date"
            name="date"
            className="form-control mb-2"
            value={formData.date}
            onChange={handleChange}
          />
          <textarea
            name="note"
            placeholder="Note"
            className="form-control mb-2"
            value={formData.note}
            onChange={handleChange}
          />
          <button type="submit" className="btn btn-primary mt-2">
            Save Expense
          </button>
        </form>
      </div>
    </div>
  );
};

export default ExpenseAdd;
