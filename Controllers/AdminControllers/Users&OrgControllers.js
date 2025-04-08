//import organization model 
const OrgModel=require("../../Models/Organization")

async function CreateNewOrg(req,res){
try{

}catch(error){
    console.log(`An error happened in the function CreateNewOrg in Users&OrgController in admin controllers : ${error.messsage}`)
    res.status(500).json({"message":"internal server error"});
}
}
async function CheckOrgExistance(name){
    try {
        const existingOrg = await OrgModel.findOne({ name: name });
        return !!existingOrg; 
      } catch (error) {
       console.log(`An error happened in the function CheckOrgExistance in Users&OrgController in admin controllers : ${error.messsage}`)
      }
}