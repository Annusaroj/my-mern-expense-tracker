import React from 'react';
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Navbar from './Component/Navbar';
import Footer from './Component/Footer';
import Login from './Component/Login';
import Register from './Component/Register';
import Home from './Component/Home';

import ExpenseAdd from './Component/ExpenseAdd';
import ExpenseEdit from './Component/ExpenseEdit';

function App() {
  return (
    <BrowserRouter>
     
      <Navbar />

      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} /> 
        <Route path="/expense-add" element={<ExpenseAdd />} /> 
        <Route path="/expense-edit" element={<ExpenseEdit />} />
      </Routes>

    
      <Footer />
    </BrowserRouter>
  );
}

export default App;
