const express = require('express');
const router = express.Router();
const AuthenticationController=require ("../Controllers/AuthenticationControllers/AuthController")
const UserController =require("../Controllers/UserProfileControllers/ProfileSectionsController")
const UserOrgController =require("../Controllers/UserProfileControllers/Organization")
const BadgeController = require("../Controllers/UserProfileControllers/BadgeController")
const Badge = require("../Models/badgeSchema")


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

  // Add this route to display user badges
  router.get('/badges', async (req, res) => {
    try {
      if (!req.session.user) {
        return res.redirect('/auth/login');
      }
      
      const userId = req.session.user.id;
      const earnedBadges = await BadgeController.getUserBadges(userId);
      const availableBadges = await Badge.find({
        _id: { $nin: earnedBadges.map(eb => eb.badgeId._id) }
      });
      
      res.render('UserProfile/user-badges', {
        earnedBadges,
        availableBadges
      });
    } catch (error) {
      console.error('Error loading badges:', error);
      res.status(500).send('Error loading badges');
    }
  });

module.exports = router;