const express = require('express');
const router = express.Router();
const EasyLevelController=require("../Controllers/SqlInjectionControllers/EasyLevel")

router.get("/EasyLevel",EasyLevelController.CreateSimulation);
router.post("/EasyLevel/Submit",EasyLevelController.PushSignupData);
router.post("/EasyLevel/signin",EasyLevelController.Signin)

module.exports=router