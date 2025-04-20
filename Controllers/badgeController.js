const Badge = require('../Models/badgeSchema');
const EarnedBadge = require('../Models/earnedBadgeSchema');

const badgeController = {
  // Check and award badges based on assessment results
  async checkAndAwardBadges(userId, category, score) {
    try {
      // Find eligible badges for the category
      const eligibleBadges = await Badge.find({ category });
      
      for (const badge of eligibleBadges) {
        // Check if user already has this badge
        const existingBadge = await EarnedBadge.findOne({
          userId,
          badgeId: badge._id
        });

        if (!existingBadge) {
          // Check if user meets criteria
          if (score >= badge.criteria.quizScore) {
            // Award the badge
            await EarnedBadge.create({
              userId,
              badgeId: badge._id,
              assessmentScore: score
            });
          }
        }
      }
    } catch (error) {
      console.error('Error in checkAndAwardBadges:', error);
    }
  },

  // Get all badges earned by a user
  async getUserBadges(userId) {
    try {
      const earnedBadges = await EarnedBadge.find({ userId })
        .populate('badgeId')
        .sort({ earnedDate: -1 });
      
      return earnedBadges;
    } catch (error) {
      console.error('Error in getUserBadges:', error);
      return [];
    }
  },

  // Load the badges page with earned and available badges
  async loadBadgesPage(req, res) {
    try {
      const userId = req.user._id;
      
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
  }
};

module.exports = badgeController; 