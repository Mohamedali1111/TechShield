const path = require('path');

exports.LoadSignUp=(req,res)=>{
    res.render('signup');
}

exports.LoadSignIn=(req,res)=>{
  res.render('signin');
}

exports.LoadHome = (req, res) => {
  res.render('index'); 
};

exports.LoadInstrucions=(req,res)=>{
  res.render('phishing-instructions');
}


// exports.LoadPrinciples=(req,res)=>{
//   res.render('principles-information');
// }


exports.LoadProfile=(req,res)=>{
  res.render('user-profile');
}


exports.LoadQuiz=(req,res)=>{
  res.render('principles-quiz');
}




exports.LoadChat=(req,res)=>{
  res.render('chatPhishing');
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

    // Fetch email details by ID
    const email = await FakeMail.findById(emailId);

    if (!email) {
      return res.status(404).send("Email not found");
    }

    // Ensure the session contains the user's email
    const loggedInUserEmail = req.session.user ? req.session.user.email : "unknown@example.com";

    // Render the template, passing both email and the logged-in user's email
    res.render('mailBody', { email, userEmail: loggedInUserEmail });
  } catch (error) {
    console.error("Error loading email body:", error);
    res.status(500).send("Error loading email body");
  }
};


exports.LoadResult = (req, res) => {
  const resultData = {
      score: 86, // Replace with your dynamic data
      percentile: 65, // Percentage of people scored lower
      categories: [
          { name: 'Unexpected link', score: 85 },
          { name: 'Confidentiality', score: 70 },
          { name: 'Poor spelling', score: 49 },
          { name: 'Unusual sender', score: 90 },
      ],
  };

  res.render('resultpage', { title: 'Results Summary', result: resultData });
};
