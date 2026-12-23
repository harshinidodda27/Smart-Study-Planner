
const StudySession = require("../models/StudySession");

// CREATE A NEW STUDY SESSION
const createSession = async (req, res) => {
    try {
        const { subject, topic, studyDate, duration, reminderTime } = req.body;

        if (!subject || !topic || !studyDate || !duration || !reminderTime) {
            return res.status(400).json({
                message: "Please fill in all fields"
            });
        }

        if (Number(duration) <= 0) {
            return res.status(400).json({
                message: "Duration must be greater than zero"
            });
        }

        const session = await StudySession.create({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            user: req.user._id
        });

        res.status(201).json({
            message: "Study session created successfully",
            session
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create study session",
            error: error.message
        });
    }
};

// GET ALL STUDY SESSIONS OF LOGGED-IN USER
const getSessions = async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user._id
        }).sort({ studyDate: 1 });

        res.status(200).json(sessions);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch study sessions",
            error: error.message
        });
    }
};

// UPDATE A STUDY SESSION
const updateSession = async (req, res) => {
    try {
        const { subject, topic, studyDate, duration, reminderTime, status } = req.body;

        if (duration !== undefined && Number(duration) <= 0) {
            return res.status(400).json({
                message: "Duration must be greater than zero"
            });
        }

        const session = await StudySession.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                subject,
                topic,
                studyDate,
                duration,
                reminderTime,
                status
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session updated successfully",
            session
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update study session",
            error: error.message
        });
    }
};

// DELETE A STUDY SESSION
const deleteSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete study session",
            error: error.message
        });
    }
};

// EXPORT FUNCTIONS
module.exports = {
    createSession,
    getSessions,
    updateSession,
    deleteSession
};
