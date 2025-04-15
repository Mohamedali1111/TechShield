const mongoose = require('mongoose');

const advancedUserCriteriaSchema = new mongoose.Schema({
  title: { type: String, default: 'TechShield Advanced' },
  requiredBadges: [String], // List of badge names e.g., ["Phish Hunter", "Malware Slayer"]
  combinedScoreThreshold: { type: Number, default: 80 },
  unlocksModule: { type: String, default: 'sql_injection' }
});

module.exports = mongoose.model('AdvancedCriteria', advancedUserCriteriaSchema);
