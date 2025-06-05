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
  module.exports={
    LoadFeedback
  }