const express = require('express');
const { getRegister, postRegister,getLogin,postLogin, logout } = require('../Controller/userController');
const userModel = require('../models/userModel');
const userRouter=express.Router();

userRouter.get("/register",getRegister);
userRouter.post("/register",postRegister);

userRouter.get("/login",getLogin);
userRouter.post("/login",postLogin);
userRouter.post("/logout",logout);
module.exports=userRouter;

