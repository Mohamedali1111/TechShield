const mongoose = require('mongoose');

const fakeMailSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  sender: {
    type: String,
    required: true,
  },
  textBeforeUrl: {
    type: String,
    required: true,
  },
  url: {
    type: String,
    required: true,
  },
  textAfterUrl: {
    type: String,
    required: true,
  },
  violatedPrinciples: {
    type: [String],
    required: true,
  },
  fake: {
    type: Boolean,
    required: true,
    default: true,
  },
  level: { 
    type: String, 
    required: true,
    enum: ['easy', 'medium', 'hard'] 
  },
});


const FakeMail = mongoose.models.FakeMail || mongoose.model('FakeMail', fakeMailSchema);

module.exports = FakeMail;
