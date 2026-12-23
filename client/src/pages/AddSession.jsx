
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function AddSession() {
    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [studyDate, setStudyDate] = useState("");
    const [duration, setDuration] = useState(60);
    const [reminderTime, setReminderTime] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/sessions`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        subject,
                        topic,
                        studyDate,
                        duration: Number(duration),
                        reminderTime
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Could not create session");
            }

            alert("Study session added successfully!");
            navigate("/dashboard");

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Add Study Session</h1>

                <form onSubmit={handleSubmit}>
                    <label>Subject</label>
                    <input
                        type="text"
                        placeholder="Enter subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                    />

                    <label>Topic</label>
                    <input
                        type="text"
                        placeholder="Enter topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        required
                    />

                    <label>Study Date</label>
                    <input
                        type="date"
                        value={studyDate}
                        onChange={(e) => setStudyDate(e.target.value)}
                        required
                    />

                    <label>Duration (minutes)</label>
                    <input
                        type="number"
                        min="1"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                        required
                    />

                    <label>Reminder Time</label>
                    <input
                        type="time"
                        value={reminderTime}
                        onChange={(e) => setReminderTime(e.target.value)}
                        required
                    />

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? "Saving..." : "Add Session"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddSession;
