
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Dashboard() {
    const [sessions, setSessions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [currentTime, setCurrentTime] = useState(new Date());

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        fetchSessions();

        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);

        return () => clearInterval(timer);
    }, []);

    const fetchSessions = async () => {
        try {
            const response = await fetch(`${API_URL}/api/sessions`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch sessions");
            }

            setSessions(Array.isArray(data) ? data : data.sessions || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const deleteSession = async (id) => {
        if (!window.confirm("Are you sure you want to delete this session?")) {
            return;
        }

        try {
            const response = await fetch(
                `${API_URL}/api/sessions/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete session");
            }

            setSessions(sessions.filter(session => session._id !== id));
        } catch (err) {
            alert(err.message);
        }
    };

    const getReminderStatus = (session) => {
        if (session.status === "Completed") {
            return "Completed";
        }

        const [year, month, day] = session.studyDate
            .slice(0, 10)
            .split("-")
            .map(Number);

        const [hours, minutes] = session.reminderTime
            .split(":")
            .map(Number);

        const reminderDate = new Date(
            year,
            month - 1,
            day,
            hours,
            minutes
        );

        const today = new Date(
            currentTime.getFullYear(),
            currentTime.getMonth(),
            currentTime.getDate()
        );

        const sessionDay = new Date(year, month - 1, day);

        if (sessionDay < today) {
            return "Overdue";
        }

        if (
            sessionDay.getTime() === today.getTime() &&
            reminderDate <= currentTime
        ) {
            return "Due Now";
        }

        return "Pending";
    };

    const todaySessions = sessions.filter(session => {
        const sessionDate = session.studyDate.slice(0, 10);

        const today = new Date();
        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        return sessionDate === todayString;
    });

    const completedSessions = sessions.filter(
        session => session.status === "Completed"
    );

    const totalMinutes = completedSessions.reduce(
        (total, session) => total + Number(session.duration),
        0
    );

    if (loading) {
        return <h2>Loading dashboard...</h2>;
    }

    return (
        <div className="dashboard-container">
            <h1>Smart Study Planner</h1>

            <h2>My Dashboard</h2>

            {error && <p>{error}</p>}

            <div className="dashboard-summary">
                <div className="summary-card">
                    <h3>Today's Sessions</h3>
                    <p>{todaySessions.length}</p>
                </div>

                <div className="summary-card">
                    <h3>Completed Sessions</h3>
                    <p>{completedSessions.length} / {sessions.length}</p>
                </div>

                <div className="summary-card">
                    <h3>Study Minutes Completed</h3>
                    <p>{totalMinutes} minutes</p>
                </div>
            </div>

            <div className="sessions-section">
                <h2>My Study Sessions</h2>

                {sessions.length === 0 ? (
                    <p>No study sessions available. Add your first session!</p>
                ) : (
                    sessions.map(session => {
                        const reminderStatus = getReminderStatus(session);

                        const statusClass = {
                            "Due Now": "status-due",
                            "Overdue": "status-overdue",
                            "Pending": "status-pending",
                            "Completed": "status-completed"
                        }[reminderStatus];

                        return (
                            <div className="session-card" key={session._id}>
                                <h3>{session.subject}</h3>

                                <p>
                                    <strong>Topic:</strong> {session.topic}
                                </p>

                                <p>
                                    <strong>Date:</strong>{" "}
                                    {session.studyDate.slice(0, 10)}
                                </p>

                                <p>
                                    <strong>Duration:</strong>{" "}
                                    {session.duration} minutes
                                </p>

                                <p>
                                    <strong>Reminder Time:</strong>{" "}
                                    {session.reminderTime}
                                </p>

                                <p>
                                    <strong>Status:</strong> {session.status}
                                </p>

                                <p>
                                    <strong>Reminder:</strong>{" "}
                                    <span className={`reminder-status ${statusClass}`}>
                                        {reminderStatus}
                                    </span>
                                </p>

                                <button
                                    onClick={() =>
                                        navigate(`/edit-session/${session._id}`)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteSession(session._id)}
                                >
                                    Delete
                                </button>
                            </div>
                        );
                    })
                )}
            </div>

            <Link to="/add-session">
                <button>Add New Study Session</button>
            </Link>
        </div>
    );
}

export default Dashboard;
