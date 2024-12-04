const mongoose = require('mongoose');

const phishingQuizSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  principlesAccuracy: [
    {
      principle: {
        type: String,
        required: true
      },
      accuracy: {
        type: Number,
        required: true
      }
    }
  ],
  overallAccuracy: {
    type: Number,
    required: true
  },
  questions: [
    {
      questionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'PrinciplesQuestion', 
        required: true
      },
      num: {
        type: Number,
        required: true
      },
      answer: {
        type: String,
        required: true
      }
    }
  ]
});

const PhishingQuiz = mongoose.model('PhishingQuiz', phishingQuizSchema);

module.exports = PhishingQuiz;
