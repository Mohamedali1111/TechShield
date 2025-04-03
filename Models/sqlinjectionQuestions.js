const mongoose = require('mongoose');

const sqlInjectionQuestionSchema = new mongoose.Schema({
  questionBody: {
    type: String,
    required: true,
    trim: true
  },
  choices: {
    type: [String],
    required: true
  },
  rightChoice: {
    type: String,
    required: true,
    trim: true
  },
  targetedCategory: {
    type: String,
    required: true,
    enum: ["Basic SQL Injection", "Union-Based Injection", "Blind SQL Injection", "Error-Based Injection", "Second-Order SQL Injection"],
    message: 'Targeted category must be a valid sql injection technique.'
  },
  hintImage: {
    type: String
  }
});

module.exports = mongoose.model('sqlInjectionQuestions', sqlInjectionQuestionSchema);