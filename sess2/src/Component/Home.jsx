import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Home = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/expense");
        setExpenses(res.data);
      } catch (error) {
        console.error("Error fetching expenses:", error);
      }
    };
    fetchExpenses();
  }, []);

  const filteredExpenses = expenses.filter(
    (exp) =>
      exp.title?.toLowerCase().includes(query.toLowerCase()) ||
      exp.category?.toLowerCase().includes(query.toLowerCase())
  );

 
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/expense/${id}`);
      setExpenses(expenses.filter((exp) => exp._id !== id));
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <main className="flex-grow-1" style={{ paddingTop: "100px", paddingBottom: "60px" }}>
        <div className="card w-100 h-auto border-0 shadow">
          <div className="card-body">
            <div className="d-flex align-items-center mb-3 gap-2" style={{ marginLeft: "105px" }}>
              
              <button className="btn btn-success" onClick={() => navigate("/expense-add")}>
                <i className="fas fa-plus"></i> Add Expense
              </button>

              <form className="d-flex" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  className="form-control me-2"
                  placeholder="Search by title/category"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button className="btn btn-primary">Search</button>
              </form>
            </div>

        
            <div className="container mt-4">
              <table className="table table-bordered table-striped text-center">
                <thead className="table-dark">
                  <tr>
                    <th>Title</th>
                    <th>Category</th>
                    <th>Amount (₹)</th>
                    <th>Payment Method</th>
                    <th>Date</th>
                    <th>Note</th>
                    <th>Edit</th>
                    <th>Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredExpenses.length > 0 ? (
                    filteredExpenses.map((exp) => (
                      <tr key={exp._id}>
                        <td>{exp.title}</td>
                        <td>{exp.category}</td>
                        <td>{exp.amount}</td>
                        <td>{exp.paymentMethod}</td>
                        <td>{new Date(exp.date).toLocaleDateString()}</td>
                        <td>{exp.note}</td>
                        <td>
                          
                          <button
                            className="btn btn-link text-primary"
                            onClick={() => navigate(`/expense-edit?id=${exp._id}`)}
                          >
                            <i className="fas fa-edit"></i> Edit
                          </button>
                        </td>
                        <td>
                          <button
                            className="btn btn-link text-danger"
                            onClick={() => handleDelete(exp._id)}
                          >
                            <i className="fas fa-trash"></i> Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8">No expenses found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
