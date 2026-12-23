
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createSession,
    getSessions,
    updateSession,
    deleteSession
} = require("../controllers/studySessionController");

// All routes below require login
router.use(protect);

// Create a study session
router.post("/", createSession);

// Get all study sessions
router.get("/", getSessions);

// Update a study session
router.put("/:id", updateSession);

// Delete a study session
router.delete("/:id", deleteSession);

module.exports = router;
