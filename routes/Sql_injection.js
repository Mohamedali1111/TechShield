const express = require('express');
const router = express.Router();
const EasyLevelController=require("../Controllers/SqlInjectionControllers/EasyLevel")
const AuthenticationController = require ("../Controllers/AuthenticationControllers/AuthController")

//check for signin before user Peform Any Action 
router.use((req, res, next) => {
    AuthenticationController.checkSignIn(req, res, next);
  });
router.get("/EasyLevel",EasyLevelController.CreateSimulation);
router.post("/EasyLevel/Submit",EasyLevelController.CheckSimulationTime,EasyLevelController.PushSignupData);
router.post("/EasyLevel/signin",EasyLevelController.CheckSimulationTime,EasyLevelController.Signin)

module.exports=router