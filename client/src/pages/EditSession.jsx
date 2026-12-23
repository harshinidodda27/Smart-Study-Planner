
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function EditSession() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [subject, setSubject] = useState("");
    const [topic, setTopic] = useState("");
    const [studyDate, setStudyDate] = useState("");
    const [duration, setDuration] = useState(60);
    const [reminderTime, setReminderTime] = useState("");
    const [status, setStatus] = useState("Pending");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSession = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    `${API_URL}/api/sessions`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load session");
                }

                const sessionList = Array.isArray(data)
                    ? data
                    : data.sessions || [];

                const session = sessionList.find(item => item._id === id);

                if (!session) {
                    throw new Error("Study session not found");
                }

                setSubject(session.subject);
                setTopic(session.topic);
                setStudyDate(new Date(session.studyDate).toLocaleDateString("en-CA"));
                setDuration(session.duration);
                setReminderTime(session.reminderTime);
                setStatus(session.status);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchSession();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/api/sessions/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        subject,
                        topic,
                        studyDate,
                        duration: Number(duration),
                        reminderTime,
                        status
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Update failed");
            }

            alert("Study session updated successfully!");
            navigate("/dashboard");

        } catch (error) {
            setError(error.message);
        }
    };

    if (loading) return <p>Loading session...</p>;

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Edit Study Session</h1>

                <form onSubmit={handleSubmit}>
                    <label>Subject</label>
                    <input value={subject} onChange={e => setSubject(e.target.value)} required />

                    <label>Topic</label>
                    <input value={topic} onChange={e => setTopic(e.target.value)} required />

                    <label>Study Date</label>
                    <input type="date" value={studyDate} onChange={e => setStudyDate(e.target.value)} required />

                    <label>Duration (minutes)</label>
                    <input type="number" min="1" value={duration} onChange={e => setDuration(e.target.value)} required />

                    <label>Reminder Time</label>
                    <input type="time" value={reminderTime} onChange={e => setReminderTime(e.target.value)} required />

                    <label>Status</label>
                    <select value={status} onChange={e => setStatus(e.target.value)}>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>

                    {error && <p style={{ color: "red" }}>{error}</p>}

                    <button type="submit">Save Changes</button>
                </form>
            </div>
        </div>
    );
}

export default EditSession;
