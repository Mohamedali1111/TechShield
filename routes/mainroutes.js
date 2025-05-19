const express = require('express');
const router = express.Router();
const MainController = require('../Controllers/MainController');
const PhishingAssesmentController = require('../Controllers/AssessmentController/phishingAssesment')
const path = require('path');

// GET route for sign-up
router.get('/signup', MainController.LoadSignUp);

router.get('/signin', MainController.LoadSignIn);

router.get('/', MainController.LoadHome);

// router.get('/mail', MainController.LoadMailPhishing);

router.get('/mailPhishing', MainController.loadMailPhishing);


router.get('/instructions', MainController.LoadInstrucions);

// router.get('/principles', MainController.LoadPrinciples);



router.get('/quiz', (req,res)=>res.redirect('/SimulatePhishing/startquiz'));

router.get('/result', MainController.LoadResult);


router.get('/modules', MainController.LoadModules);


router.get('/badges', MainController.LoadBadges);

//-----------------------
router.get('/chat', MainController.LoadChat);
// router.get('/scores', MainController.LoadScore);
router.get('/learning', MainController.LoadLearning);
router.get('/contact', MainController.LoadContact);
router.get('/about', MainController.LoadAbout);
router.get('/dashboard', MainController.LoadDashboard);
router.get('/news', MainController.LoadNews);
router.get('/feedbacks', MainController.LoadFeedback);
router.get('/manage', MainController.LoadManagement);
router.get('/managequiz', MainController.LoadQuizManage);
router.get('/managelesson', MainController.LoadLessonManage);
router.get('/managephishing', MainController.LoadPhishingManage);
router.get('/progress', MainController.LoadProgress);
router.get('/lessons', MainController.LoadLessons);
router.get('/custom', MainController.LoadCustom);
//learning hub routes
router.get('/security-basics', MainController.LoadSecurityBasics);
router.get('/cyberPrincibles', MainController.LoadcyberPrinciples);
router.get('/malware', MainController.LoadmalwareData);
router.get('/SocialEngineering', MainController.LoadSocialEngineeringData);
router.get('/NetworkSecurity', MainController.LoadNetworkSecurityData);
router.get('/Firewall', MainController.LoadFirewallData);
router.get('/Ransomware', MainController.LoadRansomwareData);
router.get('/EthicalHacking', MainController.LoadEthicalHackingData);


router.get("/subscribe",MainController.SubscribeInNewsLetter);

router.get("/malwareins",MainController.LoadMalwareInstrucions);

const UserOrgController=require("../Controllers/UserProfileControllers/Organization")
router.get("/myOrg",UserOrgController.LoadMyOrgPage)



router.post("/submit-feedback", MainController.submitFeedback);

router.post("/api/model-feedback", MainController.handleModelFeedback);

module.exports = router;