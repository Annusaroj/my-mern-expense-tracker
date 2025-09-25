const mongoose = require('mongoose');


const expenseSchema=mongoose.Schema({
title:String,
category:String,
amount:Number,
paymentMethod:String,
date:Date,
note:String
})

const expenseModel=mongoose.model("expense",expenseSchema);



module.exports=expenseModel;