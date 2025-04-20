const express = require('express');
const router = express.Router();
const badgeController = require('../Controllers/badgeController');
const Badge = require('../Models/badgeSchema');

// Get user's badges page
router.get('/badges', async (req, res) => {
    try {
        const userId = req.user._id; // Assuming you have user info in req.user
        
        // Get earned badges
        const earnedBadges = await badgeController.getUserBadges(userId);
        
        // Get all available badges
        const availableBadges = await Badge.find({
            _id: { $nin: earnedBadges.map(eb => eb.badgeId._id) }
        });

        res.render('UserProfile/user-badges', {
            earnedBadges,
            availableBadges
        });
    } catch (error) {
        console.error('Error in badge route:', error);
        res.status(500).send('Error loading badges');
    }
});

module.exports = router; 