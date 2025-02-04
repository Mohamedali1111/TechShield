const mongoose =require ('mongoose');
const ChatModel=require ("../../Models/ChatMessages")
const ChatSimulation =require("../../Models/PhishingSimulationChat")


async function GenerateLevel(req,res,level){
    //get the messages for the simulation 
    let SimulationContent = await SelectLevelChats(level);
//create the new simulation 
    const newMessageSimulation =new ChatSimulation({
        userId:req.session.user.id,
        date:new Date(),
        chats:CreateChatsInSimulation(SimulationContent),
        totalScore:0,
        simulationLevel:level
        
    });
    //remove the sensitive data from the response for security purposes 
    SimulationContent=SimulationContent.map((obj)=>{
        delete obj.isPhishing;
        delete obj.violatedPrinciples;
        return obj;
    });

//save the new simulation 
await newMessageSimulation.save();
req.session.ChatSimulation={
    id:newMessageSimulation._id.toString()
}
const content ={
    data:SimulationContent
}

res.render("chatPhishing",content);
    //test the end points with chats 
    // res.status(200).json({message:"new simulation has been created ",data:SimulationContent});
}
function CreateChatsInSimulation(content){
    return content.map(value=>{
        return {chat:value._id,
        accuracy:0};
    });
    
}



async function SelectLevelChats(level){
    try {
        // Aggregate pipeline to randomly select 4 phishing and 1 non-phishing chat
        const randomChats = await ChatModel.aggregate([
          // Match chats with the specified level
          { $match: { level: level } },
          // Group chats into phishing and non-phishing
          {
            $facet: {
              phishing: [
                { $match: { isPhishing: true } },
                { $sample: { size: 4 } } // Randomly select 4 phishing chats
              ],
              nonPhishing: [
                { $match: { isPhishing: false } },
                { $sample: { size: 1 } } // Randomly select 1 non-phishing chat
              ]
            }
          },
          // Combine the results into a single array
          {
            $project: {
              combinedChats: { $concatArrays: ["$phishing", "$nonPhishing"] }
            }
          },
          // Unwind the combined array
          { $unwind: "$combinedChats" },
          
          { $replaceRoot: { newRoot: "$combinedChats" } }
        ]);
    
        return randomChats;
      } catch (error) {
        console.error("Error fetching random chats:", error);
        throw error;
      }
}

async function SaveResponse(req,res){
    //extract the informtation from the body 
    const {MessageId,Answers}=req.body;
    //check if the id exists in the existing simulation or not 
    let CurrentSimulation = await ChatSimulation.findById(req.session.ChatSimulation.id);
    const chatexists=CurrentSimulation.chats.some(obj=>{
      
        return obj.chat.toString()===MessageId});
    if(!chatexists||Answers.length>4){
        res.status(400).json({message :"Bad Request Invalid parameters"});
        return ; 
    }
    //fetch the message from the database 
    const Message = await ChatModel.findById(MessageId);
    //calculate the score for the current message 
    let score =0;
    
    Answers.forEach(answer=>{
        if(Message.violatedPrinciples.includes(answer)){
        score+=5;
    }
});

//in case that the chat is notphishing 
if(!Message.isPhishing){
    if(Answers.length===0){
        score=20;
    }
}

let newSimulation= await UpdateMessageAccuracy(MessageId,score,CurrentSimulation);
await newSimulation.save();
    
    res.status(200).json({message:`Response has been saved succefully the TotalScore is : ${newSimulation.totalScore}`});
    //update the message accuracy in the Current simulation 
    //save the current simulation data again in database 
    //response with message saved successfully 

}

async function UpdateMessageAccuracy(MessageId,accuracy,CurrentSimulation){
    let totalScore=0;

    //iterate over its chats till found the current chat in it 
    //after founding the chat update its accuracy 
    //calculate the main accuracy again within the same loop for more efficiency 
    CurrentSimulation.chats.forEach(ChatObj=>{
        if(ChatObj.chat.toString()===MessageId){
            ChatObj.accuracy=accuracy;
        }
        totalScore +=ChatObj.accuracy;
    })
    CurrentSimulation.totalScore=totalScore;
return CurrentSimulation;

}


async function getTopScoresByLevel(req) {
    try {
        const allLevels = ['easy', 'medium', 'hard'];
        const userId = req.session.user.id;

        const topScores = await ChatSimulation.aggregate([
            { $match: { userId: new mongoose.Types.ObjectId(userId) } },
            { $sort: { totalScore: -1, date: -1 } },
            {
                $group: {
                    _id: "$simulationLevel",
                    topScore: { $first: "$totalScore" },
                    date: { $first: "$date" },
                },
            },
            { $project: { _id: 0, simulationLevel: "$_id", topScore: 1, date: 1 } },
        ]);

        const resultsWithNullLevels = allLevels.map((level) => {
            const result = topScores.find((score) => score.simulationLevel === level);
            return result
                ? { ...result, date: formatDate(result.date) }
                : { simulationLevel: level, topScore: null, date: null };
        });

        return { success: true, resultsWithNullLevels };
    } catch (error) {
        console.error("Error fetching top scores with formatted date:", error);
        throw error;
    }
}

function formatDate(date) {
    const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
    return new Intl.DateTimeFormat('en-GB', options).format(date);
  }
module.exports={
    GenerateLevel,
    SaveResponse,
    getTopScoresByLevel
}