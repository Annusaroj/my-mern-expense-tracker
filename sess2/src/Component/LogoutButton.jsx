import axios from 'axios';
import React from 'react'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const LogoutButton = () => {
   navigate={useNavigate} ;
  const handleLogout=async()=>{
    await axios.post("http://localhost:5000/logout");
    navigate("/login");
  }
    
   
  return (<>
  <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
  </>
  )
}

export default LogoutButton;