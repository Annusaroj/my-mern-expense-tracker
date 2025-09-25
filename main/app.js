const ConnectDB = require('./db/db');
const express = require('express');
const userRouter = require('./routes/userRoute');
const cors = require('cors');
const routes = require('./routes/expenseRoute');
const session = require("express-session");

ConnectDB();
const app=express();


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors());


app.use(
  session({
    secret: "KEYY", 
    resave: false,
    saveUninitialized: false,
    
  })
);

app.use("/",userRouter)
app.use("/expense",routes)
app.listen(5000,()=>{
    console.log("listening....");
    
})