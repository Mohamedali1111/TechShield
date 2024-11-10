const express = require('express');
const router = express.Router();
const authController = require('../controllers/AuthController');

// POST route for sign-up
router.post('/signup', authController.signUp);

module.exports = router;
