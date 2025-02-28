const UserModel=require("../../Models/UserModel")
const PhishSimulationModel_Mail=require("../../Models/PhishingSimulation")
const PhishSimulationModel_chat=require("../../Models/PhishingSimulationChat")
const SqlSimulationModel=require("../../Models/SqlSimulation")



async function CalculateMailPhishRank(req,res){
  CalculateSqlInjectionRank(req,res);
    const Mailresults = await PhishSimulationModel_Mail.find().sort({ totalScore: 1 });
    
    let arr=[];
    for(mail of Mailresults){
        arr[arr.length]=mail.userId;

    }
    const results = await PhishSimulationModel_Mail.aggregate([
        {
          $match: {
            simulationLevel: { $in: ["easy", "medium", "hard"] } // Filter for these levels only
          }
        },
        {
          $sort: { totalScore: 1 } 
        },
        {
          $group: {
            _id: { user: "$userId", level: "$simulationLevel" }, // Group by user and level
            highestScore: { $first: "$totalScore" }, // Take the highest score due to sorting
            simulationId: { $first: "$_id" } // Optionally return the simulation ID with highest score
          }
        },
        {
          $lookup: {
            from: "users", // Make sure this matches your actual collection name
            localField: "_id.user", // Fixed reference to group _id
            foreignField: "_id",
            as: "user"
          }
        },
        {
          $unwind: "$user" // Flatten the user array
        },
        {
          $project: {
            _id: 0,
            userId: "$_id.user",
            username: "$user.name", // Adjust if username is stored differently
            level: "$_id.level",
            highestScore: 1,
           
          }
        },
        {
            $sort: { highestScore: -1 } 
          }
      ]);
     
     
      
   return results;
      
}

async function CalculateChatPhishRank(req,res){
    const Mailresults = await PhishSimulationModel_chat.find().sort({ totalScore: 1 });
    
    let arr=[];
    for(mail of Mailresults){
        arr[arr.length]=mail.userId;

    }
    const results = await PhishSimulationModel_Mail.aggregate([
        {
          $match: {
            simulationLevel: { $in: ["easy", "medium", "hard"] } // Filter for these levels only
          }
        },
        {
          $sort: { totalScore: 1 } 
        },
        {
          $group: {
            _id: { user: "$userId", level: "$simulationLevel" }, // Group by user and level
            highestScore: { $first: "$totalScore" }, // Take the highest score due to sorting
            simulationId: { $first: "$_id" } // Optionally return the simulation ID with highest score
          }
        },
        {
          $lookup: {
            from: "users", // Make sure this matches your actual collection name
            localField: "_id.user", // Fixed reference to group _id
            foreignField: "_id",
            as: "user"
          }
        },
        {
          $unwind: "$user" // Flatten the user array
        },
        {
          $project: {
            _id: 0,
            userId: "$_id.user",
            username: "$user.name", // Adjust if username is stored differently
            level: "$_id.level",
            highestScore: 1,
           
          }
        },
        {
            $sort: { highestScore: -1 } 
          }
      ]);
     
     
      
   return results;
      
}

async function CalculateSqlInjectionRank(req,res){

    const results = await SqlSimulationModel.aggregate([
        {
          $match: {
            level: { $in: ["easy", "medium", "hard"] } // Filter for these levels only
          }
        },
        {
          $sort: { duration: -1 } 
        },
        {
          $group: {
            _id: { user: "$userId", level: "$level" }, // Group by user and level
            highestScore: { $first: "$duration" }, // Take the highest score due to sorting
            simulationId: { $first: "$_id" } // Optionally return the simulation ID with highest score
          }
        },
        {
          $lookup: {
            from: "users", // Make sure this matches your actual collection name
            localField: "_id.user", // Fixed reference to group _id
            foreignField: "_id",
            as: "user"
          }
        },
        {
          $unwind: "$user" // Flatten the user array
        },
        {
          $project: {
            _id: 0,
            userId: "$_id.user",
            username: "$user.name", // Adjust if username is stored differently
            level: "$_id.level",
            highestScore: 1,
           
          }
        },
        {
            $sort: { highestScore: 1 } 
          }
      ]);
     
     
      
   return results;

}

//rendering the user profile page sections 
 async function LoadUserRankings(req,res){
  const currentuser=await UserModel.findById(req.session.user.id);
  delete currentuser.password;
  const phishingRank= await CalculateMailPhishRank(req,res);
  //calculate rank for phishing simulation chat type 
  const PhishingChatRank=await CalculateChatPhishRank(req,res);

  const SqlSimulationRank=await CalculateSqlInjectionRank(req,res);

  res.render('UserProfile/user-rankings',{user:currentuser,phishRank:phishingRank,sqlRank:SqlSimulationRank});
}

function LoadUserImprovements(req,res){

  res.render('UserProfile/user-improvements');
}

function LoadUserBadges(req,res){

  res.render('UserProfile/user-badges');
}


function LoadUserCompetitions(req,res){

  res.render('UserProfile/user-competitions');
}



function LoadUserHistory(req,res){

  res.render('UserProfile/user-history');
}

async function LoadProfile (req,res){

  const currentuser=await UserModel.findById(req.session.user.id);
  delete currentuser.password;

  res.render('UserProfile/user-information' , {user:currentuser});
}
module.exports={
    CalculateMailPhishRank,
    CalculateChatPhishRank,
    CalculateSqlInjectionRank,
    LoadUserRankings,
    LoadProfile,
    LoadUserHistory,
    LoadUserCompetitions,
    LoadUserBadges,
    LoadUserImprovements

}