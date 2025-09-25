import React from 'react'
import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import axios from "axios";
import { Link, useNavigate } from 'react-router-dom';

function Register() {
    const [formData,setFormData]=useState({
        username:"",
        email:"",
        password:""
    })
const navigate = useNavigate();
   const  handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    }
   const  handleSubmit=async(e)=>{
        e.preventDefault();

        try {
            const res= await axios.post("http://localhost:5000/register",formData);

            alert(res.data.message || "registered successfully");   
            navigate("/login")
        } catch (error) {
            console.log(error);
           
            
        }
         
    };

    return(
<div className="container d-flex justify-content-center align-items-center vh-100 ">
    
    <div className="card" style={{width:"24rem"}}>
      
      <div className="card-body">
         <h2 className="text-center"> Register</h2>
      <form onSubmit={handleSubmit}  >
  <div className="mb-3">
    <label  className="form-label">Username:</label>
    <input type="text" className="form-control" name='username' value={formData.username} onChange={handleChange}/>
   
  </div>
  <div className="mb-3">
    <label  className="form-label">Email</label>
    <input type="email" className="form-control" name='email' value={formData.email} onChange={handleChange}/>
  </div>
  <div className="mb-3">
    <label  className="form-label">Password</label>
    <input type="password" className="form-control" name='password' value={formData.password} onChange={handleChange}/>
  </div>
  <div className="d-flex justify-content-center pt-3">
 <button type="submit" className="btn btn-primary">Submit</button>
  </div>
<div className="text-center pt-2">
 <small>Already have an Account?  <Link    to="/login" class="text-danger">Login</Link></small>
 </div>
</form>
      </div>
    </div>
</div>
    )

}

export default Register;