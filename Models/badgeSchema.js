const mongoose = require('mongoose');

const badgeSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., "SQL Hunter"
  category: { type: String, enum: ['phishing', 'malware', 'sql_injection', 'advanced'], required: true },
  icon: { type: String, required: true }, // Font Awesome class e.g. "fas fa-database"
  description: { type: String, required: true },
  criteria: {
    quizScore: { type: Number, required: true }, // Minimum score required
    hasLab: { type: Boolean, default: false },
    labDescription: { type: String },
    bonusRequirement: { type: String } // Optional
  },
  unlocksSQL: { type: Boolean, default: false } // Used in advanced logic
});

module.exports = mongoose.model('Badge', badgeSchema);
