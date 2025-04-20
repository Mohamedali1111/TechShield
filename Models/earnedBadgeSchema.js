const mongoose = require('mongoose');

const earnedBadgeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  badgeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Badge',
    required: true
  },
  earnedDate: {
    type: Date,
    default: Date.now
  },
  assessmentScore: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model('EarnedBadge', earnedBadgeSchema); 