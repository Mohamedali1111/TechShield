const express = require('express');
const router = express.Router();
const EasyLevelController=require("../Controllers/SqlInjectionControllers/EasyLevel")
const AuthenticationController = require ("../Controllers/AuthenticationControllers/AuthController")
const MainController =require("../Controllers/MainController")
const path =require("path")

//check for signin before user Peform Any Action 
router.use((req, res, next) => {

    AuthenticationController.checkSignIn(req, res, next);
  });
router.get("/EasyLevel",EasyLevelController.CreateSimulation);
router.post("/EasyLevel/Submit",EasyLevelController.CheckSimulationTime,EasyLevelController.PushSignupData);
router.post("/EasyLevel/signin",EasyLevelController.CheckSimulationTime,EasyLevelController.Signin);

//routes for loading the easy level pages ---------------------------------------------------
router.get('/EasyLevel/register',EasyLevelController.checkIfSimulation,(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/SQLinjection', 'RegisterPage.html'));
})

router.get('/EasyLevel/signin',EasyLevelController.checkIfSimulation,(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/SQLinjection', 'loginPage.html'));
})
//--------------------------------------------------- End Routes For EasyLevel ----------------------------------------------

router.get("/instructions",MainController.LoadSqlInstructions);

module.exports=router