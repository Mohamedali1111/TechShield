const mongoose = require('mongoose');

const principleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

});

const Principle = mongoose.model('Principle', principleSchema);

module.exports = Principle;
