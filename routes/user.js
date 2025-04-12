const express = require('express');
const router = express.Router();
const AuthenticationController=require ("../Controllers/AuthenticationControllers/AuthController")
const UserController =require("../Controllers/UserProfileControllers/ProfileSectionsController")
const UserOrgController =require("../Controllers/UserProfileControllers/Organization")


//Authenticate firstly before recieveing any request 
router.use((req, res, next) => {

    AuthenticationController.checkSignIn(req, res, next);
  });

  router.get("/rankingss",UserController.LoadUserRankings);

  router.get("/badgess",UserController.LoadUserBadges);

  router.get("/competitions",UserController.LoadUserCompetitions);

  router.get("/improvements",UserController.LoadUserImprovements);

  router.get("/history",UserController.LoadUserHistory);

  router.get("/organizations",UserController.LoadUserorganizations);

  router.get("/members",UserController.LoadMembers);

  router.get('/profile', UserController.LoadProfile);

  router.post('/request/JoinOrg',UserOrgController.SubmitJoinRequest);

  router.post('/request/JoinOrg/Accept',UserOrgController.AcceptUserRequest);

  router.post('/request/JoinOrg/Decline',UserOrgController.DeclineUserRequest);


module.exports = router;