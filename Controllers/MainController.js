const path = require('path');

exports.LoadSignUp=(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/signup.html'));
}