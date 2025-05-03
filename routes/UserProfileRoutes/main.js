const express = require('express');
const router = express.Router();
const AuthenticationController=require ("../../Controllers/AuthenticationControllers/AuthController")
const UserController =require("../../Controllers/UserProfileControllers/ProfileSectionsController")
const organizationRoute=require("./organizations");


//Authenticate firstly before recieveing any request 
router.use((req, res, next) => {

    AuthenticationController.checkSignIn(req, res, next);
  });

router.use("/org",organizationRoute);

  router.get("/rankingss",UserController.LoadUserRankings);

  router.get("/badgess",UserController.LoadUserBadges);

  router.get("/competitions",UserController.LoadUserCompetitions);

  router.get("/improvements",UserController.LoadUserImprovements);

  router.get("/history",UserController.LoadUserHistory);

  router.get("/organizations",UserController.LoadUserorganizations);

  router.get("/members",UserController.LoadMembers);

  router.get('/profile', UserController.LoadProfile);

  router.get('/scores', UserController.LoadUserScores);

module.exports = router;