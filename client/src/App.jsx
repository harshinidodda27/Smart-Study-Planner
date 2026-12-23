import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddSession from "./pages/AddSession";
import EditSession from "./pages/EditSession";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/add-session" element={<AddSession />} />
                <Route path="/edit-session/:id" element={<EditSession />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;