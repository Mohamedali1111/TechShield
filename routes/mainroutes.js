const express = require('express');
const router = express.Router();
const MainController = require('../controllers/MainController');

// GET route for sign-up
router.get('/signup', MainController.LoadSignUp);

module.exports = router;