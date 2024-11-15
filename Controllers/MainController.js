const path = require('path');

exports.LoadSignUp=(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/signup.html'));
}

exports.LoadSignIn=(req,res)=>{
  res.sendFile(path.join(__dirname, '../views/signin.html'));
}

exports.LoadHome=(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/index.html'));
}

exports.LoadMailPhishing=(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/mailPhishing.html'));
}

exports.LoadMailBody=(req,res)=>{
  res.sendFile(path.join(__dirname, '../views/mailBody.html'));
}

exports.LoadInstrucions=(req,res)=>{
  res.sendFile(path.join(__dirname, '../views/phishing-instructions.html'));
}





const FakeMail = require('../Models/Mails');

exports.loadMailPhishing = async (req, res) => {
  try {
    // Fetch 4 random emails from the database
    const emails = await FakeMail.aggregate([{ $sample: { size: 4 } }]);
    res.render('mailPhishing', { emails });
  } catch (error) {
    console.error("Error loading emails:", error);
    res.status(500).send("Error loading emails");
  }
};

exports.LoadMailBody = async (req, res) => {
  try {
    const emailId = req.query.emailId;

    const email = await FakeMail.findById(emailId);

    if (!email) {
      return res.status(404).send("Email not found");
    }

    res.render('mailBody', { email });
  } catch (error) {
    console.error("Error loading email body:", error);
    res.status(500).send("Error loading email body");
  }
};