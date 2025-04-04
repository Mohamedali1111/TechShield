const mongoose = require('mongoose');

const SQLInjectionTechniquesSchema = new mongoose.Schema({
    title: String,
    description: String,
    examples: [
        {
            title: String,
            description: String
        }
    ],
    lessons: [
        {
            title: String,
            description: String,
            link: String
        }
    ],
    type: String
});

module.exports = mongoose.model('SQLInjectionTechniques', SQLInjectionTechniquesSchema);

