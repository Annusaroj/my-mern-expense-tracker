import React from 'react'
import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { Link, NavLink, useNavigate } from 'react-router-dom';

function Login() {
    const [formData,setFormData]=useState({
        username:"",
        password:""
    })
const navigate = useNavigate();
   const  handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    }
   const  handleSubmit=async(e)=>{
        e.preventDefault();
try {
  const res = await axios.post("http://localhost:5000/login", formData);

  if (res.data.success) {   
    alert(res.data.message || "Login successfully");
    navigate("/home");
  } else {
    alert(res.data.message || "Invalid login");
  }
} catch (error) {
  console.error(error);
  alert("Something went wrong");
}

         
    };

    return(
<div className="container d-flex justify-content-center align-items-center vh-100">
    
    <div className="card" style={{width:"24rem"}}>
      
      <div className="card-body">
         <h2 className="text-center"> Login</h2>
      <form onSubmit={handleSubmit}  >
  <div className="mb-3">
    <label  className="form-label">Username:</label>
    <input type="text" className="form-control" name='username' value={formData.username} onChange={handleChange}/>
   
  </div>

  <div className="mb-3">
    <label  className="form-label">Password</label>
    <input type="password" className="form-control" name='password' value={formData.password} onChange={handleChange}/>
  </div>
  <div class="d-flex justify-content-center pt-3">
 <button type="submit" class="btn btn-primary">Submit</button>
 </div>
 <div class="text-center pt-2">
 <small>Don't have an Account?  <NavLink to="/register" className="text-danger">Register</NavLink></small>
 </div>
</form>
      </div>
    </div>
</div>
    )

}

export default Login;