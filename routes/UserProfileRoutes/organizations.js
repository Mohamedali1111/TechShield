const express = require('express');
const UserOrgController =require("../../Controllers/UserProfileControllers/Organization")
const router = express.Router();
 //------------------------Organization section routes ----------------------------------------
 router.post('/request/JoinOrg',UserOrgController.SubmitJoinRequest);

 router.post('/request/JoinOrg/Accept',UserOrgController.AcceptUserRequest);

 router.post('/request/JoinOrg/Decline',UserOrgController.DeclineUserRequest);

 router.delete('/delete/OrgUser',UserOrgController.RemoveOrgUser);

 router.get("/all",UserOrgController.GetAllOrganizationsPage);

 router.get("/members",UserOrgController.LoadOrgManagePage);

 router.get("/myorg",UserOrgController.LoadMyOrgPage)
//--------------------------End Organization routes -----------------------------
module.exports=router;