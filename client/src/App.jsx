import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import axios from 'axios';
import Home from './pages/Home';
import MapPage from './pages/MapPage';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import './App.css';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_URL = `${BASE_URL}/api/incidents`;
const AUTH_URL = `${BASE_URL}/api/auth`;

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('roadguard_user')));
  const [incidents, setIncidents] = useState([]);

  const fetchIncidents = async () => {
    try {
      const res = await axios.get(API_URL);
      setIncidents(res.data);
    } catch (err) {
      console.error('Error fetching incidents:', err);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('roadguard_user');
    localStorage.removeItem('roadguard_token');
    setUser(null);
  };

  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <h1>🛡️ RoadGuard</h1>
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Home</Link>
          <Link to="/map" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Live Map</Link>
          {user && (
            <Link to="/dashboard" style={{ color: 'white', textDecoration: 'none', fontWeight: '500' }}>Dashboard</Link>
          )}
          {user ? (
            <>
              <span style={{ fontSize: '0.85rem', color: '#38bdf8' }}>
                👤 {user.name} ({user.role.toUpperCase()})
              </span>
              <button
                onClick={handleLogout}
                style={{ padding: '6px 12px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              style={{ padding: '6px 14px', background: '#0284c7', color: 'white', textDecoration: 'none', borderRadius: '6px', fontWeight: '600' }}
            >
              Login
            </Link>
          )}
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home incidents={incidents} user={user} />} />
        <Route path="/map" element={<MapPage incidents={incidents} fetchIncidents={fetchIncidents} user={user} apiUrl={API_URL} />} />
        <Route path="/login" element={<LoginPage setUser={setUser} authUrl={AUTH_URL} />} />
        <Route path="/dashboard" element={user ? <Dashboard incidents={incidents} fetchIncidents={fetchIncidents} user={user} apiUrl={API_URL} /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}