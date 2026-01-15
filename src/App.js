import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import ResetData from './components/ResetData';
import userService from './services/userService';
import './App.css';

function PrivateRoute({ children }) {
  return userService.isAuthenticated() ? children : <Navigate to="/" />;
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } 
          />
        </Routes>
        {/* Add reset button for development */}
        {process.env.NODE_ENV === 'development' && <ResetData />}
      </div>
    </Router>
  );
}

export default App;