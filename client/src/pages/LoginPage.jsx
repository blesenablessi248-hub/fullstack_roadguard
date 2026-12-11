import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function LoginPage({ setUser, authUrl }) {
  const [isRegister, setIsRegister] = useState(false);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', role: 'user' });
  const navigate = useNavigate();

  const handleAuth = async (e) => {
    e.preventDefault();
    try {
      const endpoint = isRegister ? `${authUrl}/register` : `${authUrl}/login`;
      const res = await axios.post(endpoint, authForm);
      localStorage.setItem('roadguard_user', JSON.stringify(res.data.user));
      localStorage.setItem('roadguard_token', res.data.token);
      setUser(res.data.user);
      navigate('/map');
    } catch (err) {
      alert(err.response?.data?.error || 'Authentication failed');
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 'calc(100vh - 60px)', background: '#f1f5f9', padding: '20px' }}>
      <form className="form-card" style={{ width: '100%', maxWidth: '400px', padding: '28px' }} onSubmit={handleAuth}>
        <h2 style={{ marginBottom: '16px', textAlign: 'center', color: '#0f172a' }}>
          {isRegister ? 'Create RoadGuard Account' : 'Welcome Back'}
        </h2>
        {isRegister && (
          <input type="text" placeholder="Full Name" value={authForm.name} onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })} required />
        )}
        <input type="email" placeholder="Email Address" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} required />
        <input type="password" placeholder="Password" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} required />
        {isRegister && (
          <select value={authForm.role} onChange={(e) => setAuthForm({ ...authForm, role: e.target.value })}>
            <option value="user">🚗 Commuter (Regular User)</option>
            <option value="admin">👮 Traffic / Municipal Admin</option>
          </select>
        )}
        <button className="btn" type="submit" style={{ marginTop: '6px' }}>
          {isRegister ? 'Register & Continue' : 'Login'}
        </button>
        <p onClick={() => setIsRegister(!isRegister)} style={{ marginTop: '14px', fontSize: '0.9rem', color: '#0284c7', cursor: 'pointer', textAlign: 'center' }}>
          {isRegister ? 'Already have an account? Login' : "Don't have an account? Register"}
        </p>
      </form>
    </div>
  );
}