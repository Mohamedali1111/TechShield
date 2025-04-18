const Users_OrgController =require("./Users&OrgControllers")

function LoadDashboard(req,res){
    res.render('dashboard/dashboard');
  }

  async function LoadUsers(req,res){
    const AllOrg=await Users_OrgController.GetAllOrganizations();

    res.render('dashboard/manageUsers',{"Orgs":AllOrg});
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
