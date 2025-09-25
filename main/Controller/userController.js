const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const getRegister=(req,res)=>{
    res.send("register working");

}

const postRegister=async(req,res)=>{
try {
    
    const {username,email,password}=req.body; 
const user=await userModel.findOne({username});
if(user){
    return res.status(400).json({message:"username already exist"});
}
const hashPassword=await bcrypt.hash(password,10);
await userModel.create({username,password:hashPassword,email})

res.status(201).json({message:"user Registered successfully"})

} catch (error) {
    console.log(error);
    res.status(500).json({message:"server error"})
    
}

};

const getLogin=(req,res)=>{
    res.send("login working");
}

const postLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await userModel.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }


    req.session.user = {  id: user._id, username: user.username,email: user.email,
    };

    res.status(200).json({ success: true, message: "Login successful", user: req.session.user });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

const logout=(req,resp)=>{
    req.session.destroy(()=>{
        resp.redirect("/login");
    })
}


module.exports={postRegister,getRegister,getLogin,postLogin,logout};