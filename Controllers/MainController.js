const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const phishingSimulation = require("../Models/PhishingSimulation");
const securityBasicsData = require('../data/securityBasics');
const cyberPrinciplesData = require('../data/cyberPrinciples');
const malwareData = require('../data/malware');
const SocialEngineeringData = require('../data/SocialEngineering');
const NetworkSecurityData = require('../data/NetworkSecurity');
const FirewallData = require('../data/Firewall');
const RansomwareData = require('../data/Ransomware');
const EthicalHackingData = require('../data/EthicalHacking');
const Model =require ("../Models/SqlSimulation")
const UserModel =require("../Models/UserModel")
const ProfileController=require("../Controllers/UserProfileControllers/ProfileSectionsController")
const NewsLetterModel=require("../Models/NewsLetter")
const FeedBackModel=require("../Models/feedback")
exports.LoadSignUp=(req,res)=>{
    res.render('signup');
}

exports.LoadSignIn=(req,res)=>{
  res.render('signin');
}

exports.LoadHome = async (req, res) => {
const feedbacks= await FeedBackModel.find({published:true});
  res.render('index',{feedbacks:feedbacks}); 
};

exports.LoadInstrucions=(req,res)=>{
  res.render('phishing-instructions');
}

exports.LoadMalwareInstrucions=(req,res)=>{
  res.render('malware-instructions');
}


// exports.LoadPrinciples=(req,res)=>{
//   res.render('principles-information');
// }
















exports.LoadQuiz = (req, res) => {
  const quizType = req.query.quizType || "phishing"; 

  switch (quizType) {
    case "sqlinjection":
      quizTitle = "SQL Injection Quiz";
      break;
    case "malware":
      quizTitle = "Malware Prevention Quiz";
      break;
    case "phishing":
      quizTitle = "Phishing Awareness Quiz";
      break;
    default:
      quizTitle = "Cybersecurity Quiz";
  }

  res.render("quiz", { 
    quizTitle: quizTitle, 
    quizType: quizType, 
    quizScript: `/js/quiz.js`
  });
};





exports.LoadChat=(req,res)=>{
  res.render('chatPhishing');
}


// exports.LoadScore=(req,res)=>{
//   res.render('UserProfile/user-scores');
// }


exports.LoadLearning=(req,res)=>{
  res.render('learningHub');
}



exports.LoadContact=(req,res)=>{
  res.render('contactUs');
}

exports.LoadCustom=(req,res)=>{
  res.render('modelquestions');
}

exports.LoadAbout=(req,res)=>{
  res.render('aboutUs');
}

exports.LoadDashboard=(req,res)=>{
  res.render('dashboard/dashboard');
}

exports.LoadModules=(req,res)=>{
  res.render('dashboard/trainingModules');
}

exports.LoadNews=(req,res)=>{
  res.render('dashboard/newsletter');
}

exports.LoadFeedback=(req,res)=>{
  res.render('dashboard/FeedbackManagement');
}

exports.LoadManagement=(req,res)=>{
  res.render('dashboard/ModuleManagement');
}

exports.LoadBadges=(req,res)=>{
  res.render('dashboard/Badges&competitions');
}


exports.LoadQuizManage=(req,res)=>{
  res.render('dashboard/quizManagement');
}
 
exports.LoadLessonManage=(req,res)=>{
  res.render('dashboard/lessonManagement');
}

exports.LoadPhishingManage=(req,res)=>{
  res.render('dashboard/phishingManagement');
}



exports.LoadProgress=(req,res)=>{
  res.render('dashboard/progress&analytics');
}


exports.LoadLessons=(req,res)=>{
  res.render('dashboard/lessons&quizzes');
}
exports.LoadSqlInstructions=async (req,res)=>{
  const levelMedium = await Model.exists({ level: "easy", passed: true ,userId:req.session.user.id});
  const levelHard=await Model.exists({ level: "medium", passed: true,userId:req.session.user.id });
  
  let rules={Medium:levelMedium!==null,
  Hard:levelHard!==null
};


  res.render("SQLinstructions",{rules:rules});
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
  const emailId = req.query.emailId;
  async function checkSimulationTime () {
    const currentSimulation =await phishingSimulation.findById(req.session.phishing.id);
    const currentTime = new Date(); 
    const startTime = currentSimulation.date; 
    const timeLimitInMillis = 60 * 60 * 1000; //time limit is one hour for every simulation 

    const timeElapsed = currentTime - startTime;
  
    if (timeElapsed > timeLimitInMillis) {
      console.log(`Quiz ${req.session.phishing.id} time has expired.`);
      //delete the current simulation 
      delete req.session.phishing;
      res.redirect("/SimulatePhishing/highScores");
      return false ; 
    } else {
      console.log(`Quiz is still within the time limit.`);
   return true;
    }
  }

  async function checkMailinSimulation () {
    const currentSimulation=await phishingSimulation.findById(req.session.phishing.id);
    const SimulationMails=currentSimulation.mails;
    let checker = false;
    for(const mail of SimulationMails){
      if(mail.mail.toString()===emailId){
        checker = true;
        break;
      }

    }
    if(!checker){
      res.redirect("/SimulatePhishing/highScores");
    }
    return checker;

  }

  try {
    //check for simulation time witihn the boundries 
    let checker =await checkSimulationTime();
    if(!checker){
      return ; 
    }
    //check for the requested mail and verify that it is within the current simulation mails 
    checker = await checkMailinSimulation();
    if(!checker){
      return;
    }
    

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



exports.LoadSecurityBasics = (req, res) => {
  res.render('topics/security-basics', { securityData: securityBasicsData });
};

exports.LoadcyberPrinciples = (req, res) => {
  res.render('topics/security-basics', { securityData: cyberPrinciplesData });
};
exports.LoadmalwareData = (req, res) => {
  res.render('topics/security-basics', { securityData: malwareData });
};
exports.LoadSocialEngineeringData = (req, res) => {
  res.render('topics/security-basics', { securityData: SocialEngineeringData });
};
exports.LoadNetworkSecurityData = (req, res) => {
  res.render('topics/security-basics', { securityData: NetworkSecurityData });
};
exports.LoadFirewallData = (req, res) => {
  res.render('topics/security-basics', { securityData: FirewallData });
};
exports.LoadRansomwareData = (req, res) => {
  res.render('topics/security-basics', { securityData: RansomwareData });
};
exports.LoadEthicalHackingData = (req, res) => {
  res.render('topics/security-basics', { securityData: EthicalHackingData });
};

exports.SubscribeInNewsLetter= async (req,res)=>{
  const email =req.query.mail;
   await NewsLetterModel.findOneAndUpdate(
    { email }, // Search criteria
    { email }, // Update operation (if needed)
    { upsert: true, new: true, setDefaultsOnInsert: true } // Upsert: insert if not found
  );
  
  res.status(200);

}

exports.submitFeedback = async (req, res) => {
  try {
    if (!req.session.user) return res.redirect('/home/signin');

      const Feedback = require("../Models/feedback");

      const userId = req.session.user.id;

      const {name, role, feedbackText } = req.body;
      const newFeedback = new Feedback({userId, name, role, feedbackText });
      await newFeedback.save();
      res.status(200).json({ message: 'Feedback submitted successfully' });
  } catch (error) {
      res.status(500).json({ error: 'An error occurred while saving feedback' });
  }
};

exports.handleModelFeedback = async (req, res) => {
    try {
        const userData = req.body;
        
        // Get the AI service URL from environment variables
        const aiServiceUrl = process.env.AiModelUrl;
        
        if (!aiServiceUrl) {
            throw new Error('AI service URL not configured');
        }

        // Make request to AI service
        const response = await fetch(`${aiServiceUrl}/recommend`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error('AI service response was not ok');
        }

        const aiResponse = await response.json();

        // Get the first (highest confidence) recommendation
        const topRecommendation = aiResponse.all_recommendations[0];

        // Send the AI service response back to the client
        res.json({
            recommended_module: topRecommendation.module,
            reason: topRecommendation.reason,
            confidence: Math.round(topRecommendation.confidence * 100) // Convert to percentage
        });

    } catch (error) {
        console.log('Error in handleModelFeedback:', error);
        res.status(500).json({
            error: 'Failed to process model feedback',
            message: error.message
        });
    }
}

