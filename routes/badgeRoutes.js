const express = require('express');
const router = express.Router();
const badgeController = require('../Controllers/badgeController');
const Badge = require('../Models/badgeSchema');

// Get user's badges page
router.get('/badges', badgeController.loadBadgesPage);

module.exports = router; 