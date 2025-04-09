const express = require('express');
const router = express.Router();
//controller to response with pages 
const AdminMainController=require("../Controllers/AdminControllers/mainController");
//controller to handle the organozation operations 
const AdminOrgController=require("../Controllers/AdminControllers/Users&OrgControllers")
//import multer middleware to save organization images
const upload =require("../middlewares/MulterConfig")

//-------------------------------------Pages Routes ----------------------------------
//response with the dashboard page 
router.get("/dashboard",AdminMainController.LoadDashboard);
//---------------------------------End Pages routes ---------------------------

//---------------------------Organization operations routes -------------------------------
router.post('/create/Org', upload.single('image'),AdminOrgController.CreateNewOrg);
router.post('/update/OrgMod',AdminOrgController.assignModerator)
//-------------------------End Organization operations routes -----------------
module.exports=router;