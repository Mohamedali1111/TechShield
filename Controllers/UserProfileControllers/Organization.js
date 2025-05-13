//----------------Organization functions from the user module ------------------------

const UserModel=require("../../Models/UserModel")
const OrgModel=require("../../Models/Organization");
const { default: mongoose } = require("mongoose");
const OrgMails =require ("../../data/MailTemplates/Organizations")
const AuthController =require("../AuthenticationControllers/AuthController")
const PhishingSim=require("../../Models/PhishingSimulation");
const SqlSim=require("../../Models/SqlSimulation")
const MalwareSim=require("../../Models/MalwareSimulation")
const PhishingQuiz = require("../../Models/PhishingQuiz")
const SQLQuiz = require("../../Models/SQLInjectionQuiz")
const MalwareQuiz = require("../../Models/MalwareQuiz")
//--------------------------------Organization Moderator Functions START---------------------------
//add new users to the organizaton

async function AcceptUserRequest(req,res){
    const validator=await JoinRequestValidator(req);
if(!validator.status){
    res.status(400).json({"message":validator.message});
    return;
}
try{
    const {UserId}=req.body;
    const TargetedOrg=await OrgModel.findOne({
        moderator:req.session.user.id,
        'requests.user': new mongoose.Types.ObjectId(UserId)
      });
      //remove the request as it will be accepted 
      TargetedOrg.requests = TargetedOrg.requests.filter(
        req => !req.user.equals(UserId)
      );

      //add the user to the members array 
      TargetedOrg.members.push(new mongoose.Types.ObjectId(UserId));

      //save the Organization information 
      await TargetedOrg.save();

      //get the user data 
      const user = await UserModel.findOne({_id:UserId})

      //render the acceptance email content 
      const MailContent= OrgMails.GenerateAcceptanceMail(user.name,TargetedOrg.name);
      
      //generate the mail options and send it 
      const mailOptions = {
        from: 'techshieldauth@gmail.com',      
        to: user.email, 
        subject: `JoinRequest-${TargetedOrg.name}`,
       html:MailContent
      };

      res.status(200).json({
        "message":"request has been Accepted "
      });
      //send the acceptance mail 
      AuthController.SendEmail(mailOptions);

}catch(error){
    console.log(`An error happened in the function AcceptUserRequest in UserProfile Organization Controller : ${error.stack}`)
    res.status(500).json({"message":"Internal Server Error "});
}
  
}

async function DeclineUserRequest(req,res){
    const validator=await JoinRequestValidator(req);
    if(!validator.status){
        res.status(400).json({"message":validator.message});
        return;
    }
    try{
        const {UserId}=req.body;
        const TargetedOrg=await OrgModel.findOne({
            moderator:req.session.user.id,
            'requests.user': new mongoose.Types.ObjectId(UserId)
          });
          //remove the request as it will be accepted 
          TargetedOrg.requests = TargetedOrg.requests.filter(
            req => !req.user.equals(UserId)
          );
    
          //save the Organization information 
          await TargetedOrg.save();
    
          //get the user data 
          const user = await UserModel.findOne({_id:UserId})
    
          //render the acceptance email content 
          const MailContent= OrgMails.GenerateRejectionMail(user.name,TargetedOrg.name);
          
          //generate the mail options and send it 
          const mailOptions = {
            from: 'techshieldauth@gmail.com',      
            to: user.email, 
            subject: `JoinRequest-${TargetedOrg.name}`,
           html:MailContent
          };
          res.status(200).json({
            "message":"request has been Rejected "
          });
          //send the acceptance mail 
          AuthController.SendEmail(mailOptions);
    
    }catch(error){
        console.log(`An error happened in the function AcceptUserRequest in UserProfile Organization Controller : ${error.stack}`)
        res.status(500).json({"message":"Internal Server Error "});
    }

}
async function JoinRequestValidator(req){
    try{

  //1- validate that the data are not empty 
  const{UserId}=req.body;
  if(!UserId){
    return {
        "status":false,
        "message":`invalid request `
}
  }
  //2- validate that this user is not member in any organization 
  const userOrg=await OrgModel.findOne({
    'members': new mongoose.Types.ObjectId(UserId)
  });
  if(userOrg) {
    return {
        "status":false,
        "message":`the user has been already registered in ${userOrg.name} organization `
}
  }
  //3- validate that this user has already made request for this organization 
  const org = await OrgModel.findOne({
      moderator:req.session.user.id,
      'requests.user': new mongoose.Types.ObjectId(UserId)
    });
    if(!org) {
        return {
            "status":false,
            "message":`the user has not made requests for these organization `
    }
    }

    //all the validations passed 
    return{"status":true};
  
    }catch(error){
        console.log(`An error happened in the function JoinRequestValidator in Organization controller on UserProfileController : ${error.stack}`)

    }
   
}

async function RemoveOrgUser(req,res){
    try{
        const {UserId}=req.body;
        
        //get the current moderator organization and delete the user from it 
        const result = await OrgModel.updateOne(
            { moderator:req.session.user.id },
            {
              $pull: {
                members:new mongoose.Types.ObjectId(`${UserId}`)
              }
            }
          );
         
          if (result.modifiedCount > 0) {
            
            res.status(200).json({"message":"User Has Been Successfully Removed"});
            return;
          } else {
            res.status(400).json({"message":"User is not found within the organization"});
            return;
          }
          
    }catch(error){
        console.log(`An error happened in function remove User in UserProfile Organization Controller ${error.stack}`)
        res.status(500).json({"message":"Internal Server Error "})
    }


}

async function LoadOrgManagePage(req,res){
  try{
    const organization = await OrgModel.findOne({ moderator: req.session.user.id })
    .populate([
      {
        path: 'requests.user',
        select: 'name email'
      },
      {
        path: 'members',
        select: 'name email phoneNumber'
      }
    ])
    .exec();
    res.render("UserProfile/organization-members",{Org:organization});
 
  }catch(error){
    res.status(500).json({"message":"Internal Server Error "});
    console.log(`An Error Happened : ${error.stack}`)
  }



}
//--------------------------------Organization Moderator Functions END---------------------------

//--------------------------------User Functions START-------------------------------------------
//user trying to join the organization 
async function SubmitJoinRequest(req,res){
try{
    const User=req.session.user.id;
    const {OrgName}=req.body
    if(!OrgName){
        res.status(400).json({"message":"Organization Name is required "});
        return; 
    }
    const Org=await OrgModel.findOne({name:OrgName});

    if(!Org){
        res.status(400).json({"message":"No Organization with this name "});
        return;
    }

    const existingRequest = Org.requests.find(
        (request) => request.user.toString() === User.toString()
      );
    
      if (existingRequest) {
        existingRequest.date = new Date();
      } else {
       
        Org.requests.push({
          user: User,
          status: 'pending',
          date: new Date()
        });
      
      }
      await Org.save();
      res.status(200).json({"message":"the request has been created successfully "});
}catch(error){
    console.log(`An Error happened in UserProfileControllers SubmitJoinRequest  : ${error.stack}`);
    res.status(500).json({"message":"Internal Server Error"});
}
   

}
async function GetAllOrganizationsPage(req,res){
  try{
    const AllOrgs = await OrgModel.find({})
    .populate({
      path: 'moderator',
      select: 'name' 
    });
    res.render("UserProfile/JoinOrganization",{Orgs:AllOrgs});

  }catch(error){
    res.status(500).json({"messgae":"Internal Server Error "});
    console.log(`An error happened : ${error.stack}`)
  }
}

async function LoadMyOrgPage(req,res){
  try{
    const org = await OrgModel.findOne({ members: req.session.user.id }).populate('members', 'name email');
    
    if (!org) {
      return res.status(404).json({ "message": "You are not a member of any organization" });
    }

    // Get raw rankings for simulations
    let [SqlRank, MalwareRank, PhishingRank] = await Promise.all([
      SqlRankInOrg(org),
      MalwareRankInOrg(org),
      PhishRankInOrg(org)
    ]);

    // Get raw rankings for assessments
    let [SqlQuizRank, MalwareQuizRank, PhishingQuizRank] = await Promise.all([
      SqlQuizRankInOrg(org),
      MalwareQuizRankInOrg(org),
      PhishingQuizRankInOrg(org)
    ]);

    // Calculate simulation averages
    const sqlAverage = SqlRank.length > 0 
      ? Math.round(SqlRank.reduce((acc, curr) => acc + (curr.score === "NA" ? 0 : curr.score), 0) / SqlRank.length)
      : 0;

    const malwareAverage = MalwareRank.length > 0
      ? Math.round(MalwareRank.reduce((acc, curr) => acc + (curr.score === "NA" ? 0 : curr.score), 0) / MalwareRank.length)
      : 0;

    const phishingAverage = PhishingRank.length > 0
      ? Math.round(PhishingRank.reduce((acc, curr) => acc + (curr.score === "NA" ? 0 : curr.score), 0) / PhishingRank.length)
      : 0;

    // Calculate assessment averages
    const sqlQuizAverage = SqlQuizRank.length > 0
      ? Math.round(SqlQuizRank.reduce((acc, curr) => acc + (curr.score === "NA" ? 0 : curr.score), 0) / SqlQuizRank.length)
      : 0;

    const malwareQuizAverage = MalwareQuizRank.length > 0
      ? Math.round(MalwareQuizRank.reduce((acc, curr) => acc + (curr.score === "NA" ? 0 : curr.score), 0) / MalwareQuizRank.length)
      : 0;

    const phishingQuizAverage = PhishingQuizRank.length > 0
      ? Math.round(PhishingQuizRank.reduce((acc, curr) => acc + (curr.score === "NA" ? 0 : curr.score), 0) / PhishingQuizRank.length)
      : 0;

    // Process simulation rankings
    SqlRank = processRankings(SqlRank);
    MalwareRank = processRankings(MalwareRank);
    PhishingRank = processRankings(PhishingRank);

    // Process assessment rankings
    SqlQuizRank = processRankings(SqlQuizRank);
    MalwareQuizRank = processRankings(MalwareQuizRank);
    PhishingQuizRank = processRankings(PhishingQuizRank);

    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-GB');
    const formattedDateDash = formattedDate.replace(/\//g, '-');
    
    res.render("UserProfile/organization-overview", {
      org: org,
      // Simulation data
      SqlRank,
      MalwareRank,
      PhishingRank,
      sqlAverage,
      malwareAverage,
      phishingAverage,
      // Assessment data
      SqlQuizRank,
      MalwareQuizRank,
      PhishingQuizRank,
      sqlQuizAverage,
      malwareQuizAverage,
      phishingQuizAverage,
      formattedDateDash
    });
  } catch(error) {
    console.log(`An error happened ${error.stack}`);
    res.status(500).json({"message": "Internal Server Error"});
  }
}

// Helper function to process rankings
function processRankings(rankings) {
  return rankings
    .filter(entry => entry.score !== "NA")
    .sort((a, b) => b.score - a.score)
    .map((entry, index) => ({
      rank: index + 1,
      name: entry.userName,
      level: entry.level ? entry.level.charAt(0).toUpperCase() + entry.level.slice(1) : undefined,
      score: entry.score,
      date: entry.date,
      isTop: index === 0
    }));
}

// New functions to get assessment rankings
async function SqlQuizRankInOrg(org) {
  let allScores = [];
  
  await Promise.all(
    org.members.map(async (member) => {
      const quiz = await SQLQuiz.findOne({ userId: member._id })
        .sort({ overallAccuracy: -1 })
        .select('overallAccuracy date')
        .exec();
            
      allScores.push({
        userName: member.name,
        score: quiz ? quiz.overallAccuracy : "NA",
        date: formatDate(quiz?.date)
      });
    })
  );

  return allScores;
}

async function MalwareQuizRankInOrg(org) {
  let allScores = [];
  
  await Promise.all(
    org.members.map(async (member) => {
      const quiz = await MalwareQuiz.findOne({ userId: member._id })
        .sort({ overallAccuracy: -1 })
        .select('overallAccuracy date')
        .exec();
            
      allScores.push({
        userName: member.name,
        score: quiz ? quiz.overallAccuracy : "NA",
        date: formatDate(quiz?.date)
      });
    })
  );

  return allScores;
}

async function PhishingQuizRankInOrg(org) {
  let allScores = [];
  
  await Promise.all(
    org.members.map(async (member) => {
      const quiz = await PhishingQuiz.findOne({ userId: member._id })
        .sort({ overallAccuracy: -1 })
        .select('overallAccuracy date')
        .exec();
            
      allScores.push({
        userName: member.name,
        score: quiz ? quiz.overallAccuracy : "NA",
        date: formatDate(quiz?.date)
      });
    })
  );

  return allScores;
}
//--------------------------------User Functions END-------------------------------------------

//-------------------------------- Common Pages ------------------------------------------------
function formatDate(date) {
  if (!date || date === "Not Attempt") return "Not Attempt";
  const d = new Date(date);
  return `${d.getDate().toString().padStart(2, '0')}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getFullYear()}`;
}

async function SqlRankInOrg(org){
  let allScores = [];

  // Get scores for all members
  await Promise.all(
    org.members.map(async (member) => {
      const levels = ['easy', 'medium', 'hard'];
  
      // Get scores for each level
      const scores = await Promise.all(
        levels.map(async (level) => {
          const topSim = await SqlSim.findOne({ userId: member._id, level })
            .sort({ score: -1 })
            .select('score date')
            .exec();
            
          return {
            userName: member.name,
            level: level,
            score: topSim ? topSim.score : "NA",
            date: formatDate(topSim?.date)
          };
        })
      );
      
      // Add all scores to the main array
      allScores = [...allScores, ...scores];
    })
  );

  // Sort by score (putting "NA" scores at the end)
  allScores.sort((a, b) => {
    if (a.score === "NA") return 1;
    if (b.score === "NA") return -1;
    return b.score - a.score;
  });


  return allScores;
}

async function MalwareRankInOrg(org){
  let allScores = [];

  // Get scores for all members
  await Promise.all(
    org.members.map(async (member) => {
      const Trial = await MalwareSim.findOne({ userId: member._id })
        .sort({ score: -1 })
        .select('score date')       
        .exec();

      allScores.push({
        userName: member.name,
        score: Trial ? Trial.score : "NA",
        date: formatDate(Trial?.date)
      });
    })
  );

  // Sort by score (putting "NA" scores at the end)
  allScores.sort((a, b) => {
    if (a.score === "NA") return 1;
    if (b.score === "NA") return -1;
    return b.score - a.score;
  });
  
  return allScores;
}

async function PhishRankInOrg(org){
  let allScores = [];

  // Get scores for all members
  await Promise.all(
    org.members.map(async (member) => {
      const levels = ['easy', 'medium', 'hard'];
  
      // Get scores for each level
      const scores = await Promise.all(
        levels.map(async (level) => {
          const topSim = await PhishingSim.findOne({ userId: member._id, simulationLevel: level })
            .sort({ totalScore: -1 })
            .select('totalScore date')
            .exec();
            
          return {
            userName: member.name,
            level: level,
            score: topSim ? topSim.totalScore : "NA",
            date: formatDate(topSim?.date)
          };
        })
      );
      
      // Add all scores to the main array
      allScores = [...allScores, ...scores];
    })
  );

  // Sort by score (putting "NA" scores at the end)
  allScores.sort((a, b) => {
    if (a.score === "NA") return 1;
    if (b.score === "NA") return -1;
    return b.score - a.score;
  });

  return allScores;
}



module.exports={
    SubmitJoinRequest,
    AcceptUserRequest,
    DeclineUserRequest,
    RemoveOrgUser,
    GetAllOrganizationsPage,
    LoadOrgManagePage,
    LoadMyOrgPage

}
