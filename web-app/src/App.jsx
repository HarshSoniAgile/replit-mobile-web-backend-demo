// =============================================
// WEB APP - Main Application Component
// =============================================
// This is the main entry point for the React web app.
// It handles routing between the Login and Dashboard pages.
// Authentication state is managed using localStorage:
// - If a token exists in localStorage, show Dashboard
// - If no token exists, show Login page
// =============================================

import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';

function App() {
  // Check if user is already logged in by looking for a token
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [userEmail, setUserEmail] = useState(localStorage.getItem('userEmail'));

  // Called after successful login to update app state
  const handleLogin = (newToken, email) => {
    localStorage.setItem('token', newToken);
    localStorage.setItem('userEmail', email);
    setToken(newToken);
    setUserEmail(email);
  };

  // Called when user clicks logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    setToken(null);
    setUserEmail(null);
  };

  // Show Dashboard if logged in, Login page otherwise
  return token ? (
    <Dashboard email={userEmail} onLogout={handleLogout} />
  ) : (
    <Login onLogin={handleLogin} />
  );
}

export default App;
