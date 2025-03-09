const express = require('express');
const router = express.Router();
const EasyLevelController=require("../Controllers/SqlInjectionControllers/EasyLevel")
const AuthenticationController = require ("../Controllers/AuthenticationControllers/AuthController")
const MediumLevelController= require ("../Controllers/SqlInjectionControllers/MediumLevel")
const HardLevelController=require("../Controllers/SqlInjectionControllers/HardLevel")
const MainController =require("../Controllers/MainController")
const ValidationController=require("../Controllers/SqlInjectionControllers/Validations")
const path =require("path")

const SqlTechniquesController = require("../Controllers/SqlInjectionControllers/techniques")
router.get('/techniques', SqlTechniquesController.getSQLInjectionTechniques);

//------------------------------------Start Validations Section-------------------------
//check for signin before user Peform Any Action 
router.use( AuthenticationController.checkSignIn);
//validate the current simulation and time 
router.use(ValidationController.ValidateSqlMainRoutes);
//--------------------------------------------End Validations Section----------------------------

//--------------------------Start Easy Level routes --------------------------
router.get("/EasyLevel",EasyLevelController.CreateSimulation);

router.post("/EasyLevel/Submit",EasyLevelController.checkIfSimulation,EasyLevelController.PushSignupData);
router.post("/EasyLevel/signin",EasyLevelController.checkIfSimulation,EasyLevelController.Signin);


router.get('/EasyLevel/register',EasyLevelController.checkIfSimulation,(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/SQLinjection', 'RegisterPage.html'));
})

router.get('/EasyLevel/signin',EasyLevelController.checkIfSimulation,(req,res)=>{
    res.sendFile(path.join(__dirname, '../views/SQLinjection', 'loginPage.html'));
})
//--------------------------------------------------- End Routes For EasyLevel ----------------------------------------------

//--------------------------------------- Start Medium Level Routes --------------------------

router.get("/MediumLevel/",MediumLevelController.checkCurrentLevel,MediumLevelController.createsimulation);//start new simulation 
router.post("/MediumLevel/getnews",MediumLevelController.checkCurrentLevel,MediumLevelController.GetNews);//search for news 
router.post("/MediumLevel/submitmail",MediumLevelController.checkCurrentLevel,MediumLevelController.submitPoliticsMail);//politics mails news 
router.get("/MediumLevel/fifaupdates",MediumLevelController.checkCurrentLevel,MediumLevelController.SearchFifaMatches)//search for fifa match updates 
router.get("/MediumLevel/SearchMovie",MediumLevelController.checkCurrentLevel,MediumLevelController.SearchMovie);//join entertainment by email 
router.get("/MediumLevel/ai-medical-report",MediumLevelController.checkCurrentLevel,MediumLevelController.SearchAiMedicalReports);//search with in ai medical reports 
router.post("/MediumLevel/subscribe-daily-news",MediumLevelController.checkCurrentLevel,MediumLevelController.subscribeInDailyNews);//subscribe in the daily news 
router.post("/MediumLevel/submit",MediumLevelController.checkCurrentLevel,MediumLevelController.submitReport)//submit the final answers 
//--------------------------------------- End Medium Level Routes -----------------------------------

//--------------------------------------- Start Hard Level Routes ------------------------------------
router.get("/HardLevel/",HardLevelController.createsimulation);
router.get("/HardLevel/productsearch",HardLevelController.checkCurrentLevel,HardLevelController.Getproduct) //search product route
router.get("/HardLevel/productfilter",HardLevelController.checkCurrentLevel,HardLevelController.GetProductsByPrice)//get product by filter 
router.post("/HardLevel/createorder",HardLevelController.checkCurrentLevel,HardLevelController.createOrder)//create new order 
router.post("/HardLevel/submitflag",HardLevelController.checkCurrentLevel,HardLevelController.SubmitAnswer)//submit the flag and end the simulation 



router.get("/instructions",MainController.LoadSqlInstructions);




module.exports=router