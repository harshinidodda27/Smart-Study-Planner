
const mongoose = require("mongoose");

// Study Session Schema
const studySessionSchema = new mongoose.Schema({
    subject: {
        type: String,
        required: true,
        trim: true
    },

    topic: {
        type: String,
        required: true,
        trim: true
    },

    studyDate: {
        type: Date,
        required: true
    },

    duration: {
        type: Number,
        required: true,
        min: 1
    },

    reminderTime: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Pending", "Completed"],
        default: "Pending"
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, {
    timestamps: true
});

// Create Study Session Model
const StudySession = mongoose.model("StudySession", studySessionSchema);

module.exports = StudySession;
