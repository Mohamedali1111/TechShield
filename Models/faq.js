const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    videoPath: { type: String, required: true }
});

module.exports = mongoose.model('FAQ', faqSchema);