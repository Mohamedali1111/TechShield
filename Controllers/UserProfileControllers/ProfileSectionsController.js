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
 
     const [phishingRank, phishingChatRank, sqlRank] = await Promise.all([
            CalculateMailPhishRank(req, res),
            CalculateChatPhishRank(req, res),
            CalculateSqlInjectionRank(req, res)
        ])

  res.render('UserProfile/user-rankings',{user:req.session.user.name,phishRank:phishingRank,sqlRank:sqlRank});
}

function LoadUserImprovements(req,res){

  res.render('UserProfile/user-improvements');
}

async function LoadUserBadges(req, res) {
  try {
    if (!req.session.user) {
      return res.redirect('/auth/login');
    }
    
    const userId = req.session.user.id;
    const BadgeController = require('./BadgeController');
    const Badge = require('../../Models/badgeSchema');
    
    const earnedBadges = await BadgeController.getUserBadges(userId);
    const availableBadges = await Badge.find({
      _id: { $nin: earnedBadges.map(eb => eb.badgeId._id) }
    });
    
    res.render('UserProfile/user-badges', {
      earnedBadges,
      availableBadges
    });
  } catch (error) {
    console.error('Error loading badges:', error);
    res.status(500).send('Error loading badges');
  }
}

function LoadUserCompetitions(req,res){

  res.render('UserProfile/user-competitions');
}



function LoadUserHistory(req,res){

  res.render('UserProfile/user-history');
}


function LoadUserorganizations(req,res){

  res.render('UserProfile/JoinOrganization');
}

function LoadMembers(req,res){

  res.render('UserProfile/organization-members');
}

async function LoadProfile (req,res){

  const currentuser=await UserModel.findById(req.session.user.id);
  delete currentuser.password;

  res.render('UserProfile/user-information' , {user:currentuser});
}

async function LoadUserScores(req, res) {
  try {
    if (!req.session.user) return res.redirect('/auth/login');

    const userId = req.session.user.id;
    const [
      Sql, Chat, Mail, Malware
    ] = await Promise.all([
      require('../../Models/SqlSimulation').find({ userId }),
      require('../../Models/PhishingSimulationChat').find({ userId }),
      require('../../Models/PhishingSimulation').find({ userId }),
      require('../../Models/MalwareSimulation').find({ userId })
    ]);

    const format = (data, type, scoreKey, levelKey, durationKey) =>
      data.map(sim => ({
        type,
        date: sim.date,
        score: sim[scoreKey],
        level: sim[levelKey] || 'normal',
        duration: sim[durationKey] ?? 'No duration'
      }));

    const simulations = [
      ...format(Sql, 'SQL Injection', 'score', 'level', 'duration'),
      ...format(Chat, 'Phishing (Chat)', 'totalScore', 'simulationLevel'),
      ...format(Mail, 'Phishing (Mail)', 'totalScore', 'simulationLevel'),
      ...format(Malware, 'Malware', 'score', null, 'elapsedTime')
    ].sort((a, b) => b.date - a.date);

    res.render('UserProfile/user-scores', { simulations });
  } catch (err) {
    console.error('Error loading simulations:', err);
    res.status(500).send('Error loading simulations');
  }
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
    LoadUserImprovements,
    LoadUserorganizations,
    LoadMembers,
    LoadUserScores
}