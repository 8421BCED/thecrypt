import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import userService from '../services/userService';

function Signup() {
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    walletId: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  const validateForm = () => {
    if (!formData.username.trim()) {
      setError('Username is required');
      return false;
    }

    if (!formData.name.trim()) {
      setError('Full name is required');
      return false;
    }

    if (!formData.walletId.trim()) {
      setError('Wallet ID is required');
      return false;
    }

    if (!formData.walletId.startsWith('0x')) {
      setError('Wallet ID must start with "0x"');
      return false;
    }

    if (formData.walletId.length < 42) {
      setError('Wallet ID should be at least 42 characters');
      return false;
    }

    if (!formData.password) {
      setError('Password is required');
      return false;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const userData = {
        username: formData.username.trim(),
        name: formData.name.trim(),
        walletId: formData.walletId.trim(),
        password: formData.password
      };

      const newUser = await userService.signup(userData);
      
      setSuccess(`🎉 Account created successfully! Welcome ${newUser.name}`);
      
      // Auto login after successful signup
      setTimeout(() => {
        userService.login(newUser.username, newUser.password);
        navigate('/dashboard');
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const generateTestWalletId = () => {
    const chars = '0123456789abcdef';
    let walletId = '0x';
    for (let i = 0; i < 40; i++) {
      walletId += chars[Math.floor(Math.random() * chars.length)];
    }
    
    setFormData({
      ...formData,
      walletId: walletId
    });
  };

  return (
    <div className="auth-container">
      <h1 className="crypto-title">🚀 Join CryptoWorld</h1>
      
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username *</label>
          <input
            type="text"
            id="username"
            name="username"
            className="form-input"
            value={formData.username}
            onChange={handleChange}
            placeholder="Choose a username"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            className="form-input"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <label htmlFor="walletId">Crypto Wallet ID *</label>
            <button
              type="button"
              onClick={generateTestWalletId}
              style={{
                background: '#4299e1',
                color: 'white',
                border: 'none',
                padding: '5px 10px',
                borderRadius: '5px',
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              Generate Test ID
            </button>
          </div>
          <input
            type="text"
            id="walletId"
            name="walletId"
            className="form-input"
            value={formData.walletId}
            onChange={handleChange}
            placeholder="0x..."
            required
          />
          <small style={{ color: '#718096', fontSize: '0.85rem' }}>
            Must start with '0x' followed by 40 hex characters (42 total)
          </small>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password *</label>
          <input
            type="password"
            id="password"
            name="password"
            className="form-input"
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a strong password"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password *</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            className="form-input"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            required
          />
        </div>

        <button type="submit" className="auth-button" disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Crypto Account'}
        </button>
      </form>

      <div className="auth-switch">
        Already have an account? 
        <Link to="/" className="auth-link">Login here</Link>
      </div>

      <div style={{ 
        marginTop: '20px', 
        padding: '15px', 
        background: '#f0fff4', 
        borderRadius: '10px',
        border: '1px solid #9ae6b4',
        fontSize: '0.9rem'
      }}>
        <strong>💡 Pro Tip:</strong> Use the "Generate Test ID" button for a valid wallet address format.
      </div>
    </div>
  );
}

export default Signup;