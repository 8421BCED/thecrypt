import React from 'react';
import userService from '../services/userService';

function ResetData() {
  const resetAllData = () => {
    if (window.confirm('Are you sure you want to reset all user data? This cannot be undone.')) {
      localStorage.removeItem('cryptoUsers');
      localStorage.removeItem('currentUser');
      window.location.reload();
    }
  };

  return (
    <button 
      onClick={resetAllData}
      style={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: '#e53e3e',
        color: 'white',
        border: 'none',
        padding: '10px 15px',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '0.8rem',
        zIndex: 1000
      }}
    >
      🔄 Reset Data
    </button>
  );
}

export default ResetData;