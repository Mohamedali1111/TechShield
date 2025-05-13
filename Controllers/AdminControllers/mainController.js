const Users_OrgController = require("./Users&OrgControllers")
const UserModel = require("../../Models/UserModel")

function LoadDashboard(req,res){
    res.render('dashboard/dashboard');
}

async function LoadUsers(req,res){
    try {
        // Get all organizations
        const AllOrg = await Users_OrgController.GetAllOrganizations();
        
        // Get all users with selected fields
        const AllUsers = await UserModel.find({}, 'name email role isModerator').lean();
        
        res.render('dashboard/manageUsers', {
            "Orgs": AllOrg,
            "Users": AllUsers
        });
    } catch (error) {
        console.error('Error loading users:', error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}

function VerifyCurrentUser(req,res,next){
if(req.session.user.role!=="Admin"){
  res.redirect("/home");
  return;
}
return next();
}

module.exports={
    LoadDashboard,
    VerifyCurrentUser,
    LoadUsers
}
