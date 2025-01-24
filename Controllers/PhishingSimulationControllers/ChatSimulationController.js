const mongoose =require ('mongoose');
const ChatModel=require ("../../Models/ChatMessages")


async function GenerateLevel(req,res,level){
    //the user will request level easy,medium,hard
    let SimulationContent = await SelectLevelChats(level);
    SimulationContent=SimulationContent.map((obj)=>{
        delete obj.isPhishing;
        delete obj.violatedPrinciples;
        return obj;
    })
    //based on the level the system will generate the chats 
    //test the end points with chats 
    res.status(200).json({message:"the level generated successfully ",data:SimulationContent});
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
module.exports={
    GenerateLevel
}