const mongoose = require('mongoose');

const ConnectDB=()=>{
    mongoose.connect("mongodb://localhost:27017/myrec").then((result) => {
        console.log("connected...");
        
    }).catch((err) => {
        console.log(err);
        
    });
}

module.exports=ConnectDB;