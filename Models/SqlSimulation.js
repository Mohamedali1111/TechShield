const mongoose = require("mongoose");

const SimulationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }, // Reference to User model
    date: { type: Date, default: Date.now }, // Auto-assign current date
    duration: { type: Number, required: true }, // Duration in seconds or minutes// ID of the attempted SQL injection
    flag: { type: String, default: null }, // Flag (Only for "hard" level)
    level: { 
        type: String, 
        enum: ["easy", "medium", "hard"], 
        required: true 
    },
    passed:{type:Boolean,default: false},
    score:{type:Number,required:true},
});

const Simulation = mongoose.model("SqlSimulations", SimulationSchema);

module.exports = Simulation;
