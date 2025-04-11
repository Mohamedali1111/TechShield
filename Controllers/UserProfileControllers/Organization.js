//----------------Organization functions from the user module ------------------------

const UserModel=require("../../Models/UserModel")
const OrgModel=require("../../Models/Organization")
//--------------------------------Organization Moderator Functions START---------------------------
//add new users to the organizaton
async function AddNewUsers(req,res){
    //check if the logged user is moderator or not 
    //get the moderator organization id 
    //extract the array of users from the request 
    //perform the actions to add the users to the organization 
    //send confirmation mails to the users 
    //response with 200 
}
async function AcceptUserRequest(req,res){

    //1- validate that the data are not empty 
    //2- validate that this user has already made request for this organization 
    //3- validate that this user is not member in any organization 
    
    //recieve the user id 
    //recieve the org id 
    //remove the user request from the array in the organization document 
    //add the user to the members array in the organization document
    //send acceptance email to the user 
    //response with done 
}

async function DeclineUserRequest(req,res){
       //1- validate that the data are not empty 
    //2- validate that this user has already made request for this organization 
    //3- validate that this user is not member in any organization 
    
    //recieve the user id 
    //recieve the org id 
    //remove the user request from the array in the organization document 
    //add the user to the members array in the organization document
    //send rejection email to the user 
    //response with done 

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
//--------------------------------User Functions END-------------------------------------------


module.exports={
    SubmitJoinRequest
}
