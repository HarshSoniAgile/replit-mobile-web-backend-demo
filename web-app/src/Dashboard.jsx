// =============================================
// DASHBOARD PAGE COMPONENT
// =============================================
// This component is shown after successful login.
// It displays:
// - "Admin Dashboard" heading
// - The logged-in user's email
// - A logout button that clears the token
// =============================================

import React from 'react';

function Dashboard({ email, onLogout }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Admin Dashboard</h1>
        <div style={styles.info}>
          <p style={styles.label}>Logged in as:</p>
          <p style={styles.email}>{email}</p>
        </div>
        <button onClick={onLogout} style={styles.button}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f0f2f5',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    margin: 0
  },
  card: {
    backgroundColor: '#fff',
    padding: '40px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '500px',
    textAlign: 'center'
  },
  title: {
    color: '#333',
    fontSize: '28px',
    marginBottom: '20px'
  },
  info: {
    marginBottom: '30px'
  },
  label: {
    color: '#888',
    fontSize: '14px',
    margin: '0 0 5px 0'
  },
  email: {
    color: '#4a90d9',
    fontSize: '18px',
    fontWeight: '600',
    margin: 0
  },
  button: {
    padding: '10px 30px',
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontSize: '14px',
    cursor: 'pointer'
  }
};

export default Dashboard;
