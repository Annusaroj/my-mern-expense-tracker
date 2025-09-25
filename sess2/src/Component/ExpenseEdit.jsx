import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const ExpenseEdit = () => {
  const { id } = useParams(); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    amount: "",
    paymentMethod: "",
    date: "",
    note: "",
  });

  useEffect(() => {
    const fetchExpense = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/expense/${id}`);
        setFormData(res.data);
      } catch (error) {
        console.error("Error fetching expense:", error);
      }
    };
    fetchExpense();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/expense/${id}`, formData);
      alert("Expense updated successfully");
      navigate("/home");
    } catch (error) {
      console.error("Error updating expense:", error);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <main
        className="flex-grow-1"
        style={{ paddingTop: "100px", paddingBottom: "80px", overflowY: "auto" }}
      >
        <div className="container mt-3 mb-5">
          <div className="card shadow p-4">
            <h3 className="mb-4">Edit Expense</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Title</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Category</label>
                <input
                  type="text"
                  name="category"
                  className="form-control"
                  value={formData.category}
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  className="form-control"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Payment Method</label>
                <select
                  name="paymentMethod"
                  className="form-select"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="">Choose...</option>
                  <option value="Cash">Cash</option>
                  <option value="Card">Card</option>
                  <option value="UPI">UPI</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  name="date"
                  className="form-control"
                  value={formData.date} 
                  onChange={handleChange}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Note</label>
                <textarea
                  name="note"
                  className="form-control"
                  value={formData.note}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-primary mt-2 mb-3">
                Update Expense
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ExpenseEdit;
