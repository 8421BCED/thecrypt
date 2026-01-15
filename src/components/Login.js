import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import userService from '../services/userService';

function Login() {
  const [formData, setFormData] = useState({
    username: 'crypto_user1', // Default test user
    password: 'password123'    // Default test password
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [testUsers, setTestUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load test users for display
    const users = userService.getAllUsers();
    setTestUsers(users);
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await userService.login(formData.username, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTestLogin = (username, password) => {
    setFormData({ username, password });
  };

  return (
    <div className="auth-container">
      <h1 className="crypto-title">🔐 CryptoLogin</h1>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            className="form-input"
            value={formData.username}
            onChange={handleChange}
            placeholder="Enter your username"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            className="form-input"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? 'Logging in...' : 'Login to Crypto Account'}
        </button>
      </form>

      <div className="auth-switch">
        Don't have an account? 
        <Link to="/signup" className="auth-link">Sign up here</Link>
      </div>

      <div style={{ 
        marginTop: '30px', 
        padding: '15px', 
        background: '#f7fafc', 
        borderRadius: '10px',
        border: '1px solid #e2e8f0'
      }}>
        <h4 style={{ color: '#4a5568', marginBottom: '10px' }}>🧪 Test Accounts:</h4>
        {testUsers.map((user, index) => (
          <div key={user.id} style={{ 
            margin: '10px 0', 
            padding: '10px', 
            background: '#edf2f7', 
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onClick={() => handleTestLogin(user.username, user.password)}
          onMouseEnter={(e) => e.currentTarget.style.background = '#e2e8f0'}
          onMouseLeave={(e) => e.currentTarget.style.background = '#edf2f7'}>
            <div style={{ fontWeight: '600' }}>Username: {user.username}</div>
            <div style={{ fontSize: '0.9rem', color: '#718096' }}>Password: {user.password}</div>
            <div style={{ fontSize: '0.85rem', color: '#a0aec0' }}>Click to autofill</div>
          </div>
        ))}
      </div>

      <div style={{ 
        marginTop: '20px', 
        fontSize: '0.9rem', 
        color: '#718096',
        textAlign: 'center' 
      }}>
        <strong>Note:</strong> Users are stored in browser's localStorage
      </div>
    </div>
  );
}

export default Login;