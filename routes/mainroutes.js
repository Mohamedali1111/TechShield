const express = require('express');
const router = express.Router();
const MainController = require('../Controllers/MainController');
const PhishingAssesmentController = require('../Controllers/PhishingAssesmentController/phishingAssesment')
const path = require('path');

// GET route for sign-up
router.get('/signup', MainController.LoadSignUp);

router.get('/signin', MainController.LoadSignIn);

router.get('/', MainController.LoadHome);

// router.get('/mail', MainController.LoadMailPhishing);

router.get('/mailPhishing', MainController.loadMailPhishing);


router.get('/instructions', MainController.LoadInstrucions);

// router.get('/principles', MainController.LoadPrinciples);

router.get('/profile', MainController.LoadProfile);

router.get('/quiz', (req,res)=>res.redirect('/SimulatePhishing/startquiz'));

router.get('/result', MainController.LoadResult);


router.get('/modules', MainController.LoadModules);


router.get('/badges', MainController.LoadBadges);

//-----------------------
router.get('/chat', MainController.LoadChat);
router.get('/scores', MainController.LoadScore);
router.get('/learning', MainController.LoadLearning);
router.get('/contact', MainController.LoadContact);
router.get('/about', MainController.LoadAbout);
router.get('/dashboard', MainController.LoadDashboard);
router.get('/manage', MainController.LoadManagement);
router.get('/users', MainController.LoadUsers);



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


router.get("/rankingss",MainController.LoadUserRankings);

router.get("/badgess",MainController.LoadUserBadges);

router.get("/competitions",MainController.LoadUserCompetitions);

router.get("/improvements",MainController.LoadUserImprovements);

router.get("/history",MainController.LoadUserHistory);

module.exports = router;