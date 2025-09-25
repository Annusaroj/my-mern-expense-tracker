import React from "react";
import logo from "../assets/logo.png"; 

import { useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/logout");
      navigate("/login"); 
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container-fluid d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center">
          <img src={logo} alt="logo" height="70px" width="70px" style={{ borderRadius: "50%", marginLeft: "8px" }} />
          <span className="text-light fs-4 ms-3">Expense Tracker</span>
        </div>
        <button className="btn btn-danger me-4" onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
