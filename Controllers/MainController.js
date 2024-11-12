const path = require('path');

exports.LoadSignUp=(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/signup.html'));
}

exports.LoadHome=(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/index.html'));
}

exports.LoadMailPhishing=(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/mailPhishing.html'));
}