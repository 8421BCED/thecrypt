import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userService from '../services/userService';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [cryptoData, setCryptoData] = useState([]);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({});
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = userService.getCurrentUser();
    if (!currentUser) {
      navigate('/');
      return;
    }
    setUser(currentUser);
    setEditForm({
      name: currentUser.name,
      walletId: currentUser.walletId
    });
    
    // Mock crypto data
    const mockCryptoData = [
      { id: 1, name: 'Bitcoin', symbol: 'BTC', price: '$68,423', change: '+2.3%', icon: '₿' },
      { id: 2, name: 'Ethereum', symbol: 'ETH', price: '$3,812', change: '+1.8%', icon: 'Ξ' },
      { id: 3, name: 'Cardano', symbol: 'ADA', price: '$0.52', change: '-0.5%', icon: 'A' },
      { id: 4, name: 'Solana', symbol: 'SOL', price: '$172', change: '+5.2%', icon: '◎' },
      { id: 5, name: 'Polkadot', symbol: 'DOT', price: '$7.34', change: '+0.8%', icon: '●' },
      { id: 6, name: 'Chainlink', symbol: 'LINK', price: '$17.29', change: '+3.1%', icon: '🔗' },
    ];
    
    setCryptoData(mockCryptoData);
  }, [navigate]);

  const handleLogout = () => {
    userService.logout();
    navigate('/');
  };

  const handleEditToggle = () => {
    setEditing(!editing);
    setMessage('');
  };

  const handleEditChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProfile = () => {
    if (!editForm.name.trim() || !editForm.walletId.trim()) {
      setMessage('Name and Wallet ID are required');
      setMessageType('error');
      return;
    }

    if (!editForm.walletId.startsWith('0x')) {
      setMessage('Wallet ID must start with 0x');
      setMessageType('error');
      return;
    }

    try {
      const updatedUser = userService.updateUser(user.id, editForm);
      setUser(updatedUser);
      setEditing(false);
      setMessage('Profile updated successfully!');
      setMessageType('success');
      
      // Clear message after 3 seconds
      setTimeout(() => {
        setMessage('');
      }, 3000);
    } catch (error) {
      setMessage(error.message);
      setMessageType('error');
    }
  };

  const exportUsersData = () => {
    const dataUri = userService.exportUsersToJson();
    const a = document.createElement('a');
    a.href = dataUri;
    a.download = 'crypto_users_backup.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (!user) {
    return null;
  }

  return (
    <div>
      <div className="navbar">
        <div className="nav-title">🚀 CryptoDashboard</div>
        <div className="nav-user">Welcome, {user.name}</div>
      </div>
      
      <div className="dashboard-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1 className="crypto-title">Your Crypto Profile</h1>
          <div>
            <button 
              onClick={handleEditToggle} 
              style={{
                background: '#4299e1',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                marginRight: '10px',
                cursor: 'pointer'
              }}
            >
              {editing ? 'Cancel Edit' : 'Edit Profile'}
            </button>
            <button 
              onClick={exportUsersData}
              style={{
                background: '#38a169',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Export Data
            </button>
          </div>
        </div>
        
        {message && (
          <div className={messageType === 'error' ? 'error-message' : 'success-message'}>
            {message}
          </div>
        )}
        
        <div className="user-info">
          <div className="info-item">
            <span className="info-label">Username:</span>
            <span className="info-value">{user.username}</span>
            <small style={{ color: '#718096', marginLeft: '10px' }}>(Cannot be changed)</small>
          </div>
          
          <div className="info-item">
            <span className="info-label">Full Name:</span>
            {editing ? (
              <input
                type="text"
                name="name"
                className="form-input"
                value={editForm.name}
                onChange={handleEditChange}
                style={{ width: '100%', marginTop: '5px' }}
              />
            ) : (
              <span className="info-value">{user.name}</span>
            )}
          </div>
          
          <div className="info-item">
            <span className="info-label">Wallet ID:</span>
            {editing ? (
              <input
                type="text"
                name="walletId"
                className="form-input"
                value={editForm.walletId}
                onChange={handleEditChange}
                style={{ width: '100%', marginTop: '5px', fontFamily: 'monospace' }}
              />
            ) : (
              <div className="wallet-display">{user.walletId}</div>
            )}
          </div>
          
          <div className="info-item">
            <span className="info-label">Account ID:</span>
            <span className="info-value">#{user.id.toString().padStart(6, '0')}</span>
          </div>
          
          {editing && (
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button 
                onClick={handleSaveProfile}
                style={{
                  background: '#48bb78',
                  color: 'white',
                  border: 'none',
                  padding: '12px 30px',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  cursor: 'pointer'
                }}
              >
                Save Changes
              </button>
            </div>
          )}
        </div>

        <h2 style={{ color: '#2d3748', margin: '30px 0 20px 0' }}>📊 Market Overview</h2>
        
        <div className="crypto-grid">
          {cryptoData.map((crypto) => (
            <div key={crypto.id} className="crypto-card">
              <div className="crypto-icon">{crypto.icon}</div>
              <h3>{crypto.name}</h3>
              <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '10px 0' }}>
                {crypto.price}
              </p>
              <p style={{ 
                color: crypto.change.startsWith('+') ? '#38a169' : '#e53e3e',
                fontWeight: '600'
              }}>
                {crypto.change}
              </p>
              <small style={{ color: '#718096' }}>{crypto.symbol}</small>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>

        <div style={{ 
          marginTop: '30px', 
          padding: '20px', 
          background: '#f7fafc', 
          borderRadius: '10px',
          fontSize: '0.9rem',
          color: '#718096'
        }}>
          <h4 style={{ color: '#4a5568', marginBottom: '10px' }}>ℹ️ Storage Information:</h4>
          <p>Your user data is stored in your browser's localStorage. Click "Export Data" to download a JSON backup.</p>
          <p>Total registered users: {userService.getAllUsers().length}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;