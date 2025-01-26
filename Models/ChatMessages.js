const mongoose = require('mongoose');

// Define the Message Schema
const messageSchema = new mongoose.Schema({
  sender: { type: String, required: true },
  beforeUrl: { type: String, required: true },
  url: { type: String, required: true },
  afterUrl: { type: String, required: true },
  isPhishing: { type: Boolean, required: true },
  level: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
  violatedPrinciples: { type: [String], required: function() { return this.isPhishing; } }, // Only required if isPhishing is true
});

const model=mongoose.model("ChatMessages",messageSchema);

module.exports =model;