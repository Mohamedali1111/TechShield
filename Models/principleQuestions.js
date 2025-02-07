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
  targetedPrinciple: {
    type: String,
    required: true, 
    enum: [
      "Impersonation of Trusted Sources",
      "Sense of Urgency",
      "Requests for Sensitive Information",
      "Suspicious Links and URL Spoofing",
      "Unexpected Attachments or Links",
      "Poor Grammar and Spelling",
      "Unusual Sender Address",
      "Generic Greetings and Lack of Personalization",
    ], 
    message: 'Targeted principle must be a valid principle.',
  },
  hintImage: { type: String } // URL or path to your pre-generated hint image

});


const PrinciplesQuestion = mongoose.model('PrinciplesQuestion', PrinciplesQuestionSchema);

module.exports = PrinciplesQuestion;
