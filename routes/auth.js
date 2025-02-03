const express = require('express');
const router = express.Router();
const authController = require('../Controllers/AuthenticationControllers/AuthController');

// POST route for sign-up
router.post('/signup', authController.signUp);

router.post('/signin', authController.signIn);

router.get('/verifyemail/:id',authController.VerifyMail)
module.exports = router;
