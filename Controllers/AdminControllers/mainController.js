function LoadDashboard(req,res){
    res.render('dashboard/dashboard');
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
    VerifyCurrentUser
  }
