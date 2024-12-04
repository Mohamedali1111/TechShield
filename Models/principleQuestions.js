const mongoose = require('mongoose');

// Define the schema
const PrinciplesQuestionSchema = new mongoose.Schema({
  questionBody: {
    type: String,
    required: true, // Makes the field mandatory
    trim: true, // Removes leading/trailing whitespace
  },
  choices: {
    type: [String], // Array of strings
    required: true,

  },
  rightChoice: {
    type: String,
    required: true,
    trim: true,

  },
});


const PrinciplesQuestion = mongoose.model('PrinciplesQuestion', PrinciplesQuestionSchema);

module.exports = PrinciplesQuestion;
