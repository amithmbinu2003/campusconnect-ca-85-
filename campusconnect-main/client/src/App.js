// client/src/App.js

import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import './App.css';
import AddEvent from './pages/AddEvent';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function EventList() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('https://campusconnect-bcrp.onrender.com/api/events')
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
      })
      .catch((err) => {
        console.error("Error fetching events:", err);
      });
  }, []);

  return (
    <div className="App">
      <h1>CampusConnect</h1>
      <h2>Upcoming Events</h2>
      <ul>
        {events.length === 0 && <p>No events found.</p>}
        {events.map((event) => (
          <li key={event._id}>
            <strong>{event.title}</strong><br />
            {event.description} <br />
            📅 {new Date(event.date).toLocaleDateString()}
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <nav style={{ marginBottom: '1rem' }}>
      {token && <Link to="/">🏠 Home</Link>}{" "}
      {token && role === 'admin' && <>| <Link to="/add-event">➕ Add Event</Link></>}
      {!token ? (
        <>
          | <Link to="/login">🔑 Login</Link> | <Link to="/register">📝 Register</Link>
        </>
      ) : (
        <>
          {role === 'admin' && <> | <Link to="/admin">🛠 Admin Dashboard</Link></>}
          {role === 'student' && <> | <Link to="/student">🎓 Student Dashboard</Link></>}
          {" | "}
          <button onClick={handleLogout}>🚪 Logout</button>
        </>
      )}
    </nav>
  );
}

function App() {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  return (
    <Router>
      <div className="App" style={{ padding: '1rem' }}>
        <Navbar />
        <Routes>
          {/* Redirect to login if not logged in */}
          <Route
            path="/"
            element={
              <ProtectedRoute role="student">
                <EventList />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-event"
            element={
              <ProtectedRoute role="admin">
                <AddEvent />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/student"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={token ? <Navigate to="/" /> : <Login />} />
          <Route path="/register" element={token ? <Navigate to="/" /> : <Register />} />
          {/* Catch all unknown routes */}
          <Route path="*" element={<Navigate to={token ? "/" : "/login"} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
