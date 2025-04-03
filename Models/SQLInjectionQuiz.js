const mongoose = require('mongoose');

const SQLInjectionQuizSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  // store accuracy per category here
  categoriesAccuracy: [
    { category: String, accuracy: { type: Number, default: 0 } },
  ],
  overallAccuracy: { type: Number, default: 0 },
  questions: [
    {
      questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'sqlinjectionQuestion' },
      num: Number,
      answer: { type: String, default: "" },
    },
  ],
});

module.exports = mongoose.model('SQLinjectionQuiz', SQLInjectionQuizSchema);
