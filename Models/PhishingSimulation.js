
const mongoose = require('mongoose');


const PhishingSimulationSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mails: [
    {
      mail: { type: mongoose.Schema.Types.ObjectId, ref: 'FakeMail' }, 
      accuracy: { type: Number, default: 0 }, 
    },
  ],
  totalScore: { type: Number, min: 0, max: 100, default: 0 },
  simulationLevel: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
  
});

module.exports = mongoose.model('PhishingSimulation_Mails', PhishingSimulationSchema);
