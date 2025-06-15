const FeedbackModel=require("../../Models/feedback")

//load all the feedbacks 
async function LoadFeedback(req,res){
    try{
        const result = await FeedbackModel.aggregate([
            {
              $facet: {
                published: [{ $match: { published: true } }],
                unpublished: [{ $match: { published: false } }]
              }
            }
          ]);
        
        res.render('dashboard/FeedbackManagement',{published:result[0].published,unpublished:result[0].unpublished});
    }catch(error){
        console.log(`An error happened at function load feedbacks in feedbacks controller admin section : ${error.stack}`);
        res.redirect("/home/Error")
    }
   
}

//chnage the feedback status 
async function changestatus(req,res){
  try{
    const {id,status}=req.body
    await FeedbackModel.findByIdAndUpdate(id,{published:status});
    res.status(200).json({message:"the status has been updated "});
  }catch(error){
    console.log(`An error happened in the change feedback status function : ${error.stack}`);
    res.status(500).json({"message":"Internal Server Error"})
  }
  
}

async function deleteFeedback(req,res){
  try{
    const {id}=req.body;
    await FeedbackModel.findByIdAndDelete(id);
    res.status(200).json({message:"the feedback has been deleted"});
  }catch(error){
    console.log(`An error happened in the change feedback status function : ${error.stack}`);
    res.status(500).json({"message":"Internal Server Error"})
  }
 

}
  module.exports={
    LoadFeedback,
    changestatus,
    deleteFeedback
  }