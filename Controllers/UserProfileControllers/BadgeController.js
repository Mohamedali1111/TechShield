const EarnedBadge = require('../../Models/earnedBadgeSchema');

const BadgeController = {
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
  }
};

module.exports = BadgeController; 