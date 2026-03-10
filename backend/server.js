// =============================================
// AUTH DEMO BACKEND - Express + JWT + bcrypt
// =============================================
// This server handles user authentication.
// It uses JWT (JSON Web Tokens) to create a
// secure token after successful login, and
// bcrypt to safely hash and compare passwords.
// =============================================

const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 3000;

// Secret key used to sign JWT tokens
// In production, store this in environment variables
const JWT_SECRET = process.env.SESSION_SECRET || 'demo_jwt_secret_key';

// Enable CORS for all origins so the web app
// and mobile app can make requests to this server
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// =============================================
// IN-MEMORY DEMO USER
// =============================================
// In a real app, users would be stored in a database.
// Here we create a single demo user with a hashed password.
// bcrypt.hashSync hashes the plain text password "123456"
// The second argument (10) is the salt rounds for security.
const demoUser = {
  email: 'admin@test.com',
  password: bcrypt.hashSync('123456', 10),
  role: 'admin'
};

// =============================================
// LOGIN ENDPOINT
// =============================================
// POST /api/auth/login
//
// How login works:
// 1. Client sends email and password in the request body
// 2. Server checks if the email matches the demo user
// 3. Server uses bcrypt.compare to check the password
//    against the stored hash (never compare plain text!)
// 4. If credentials are valid, server creates a JWT token
//    containing the user's email and role
// 5. The token is sent back to the client
// 6. Client stores the token and sends it with future requests
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate that email and password were provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }

    // Check if the email matches our demo user
    if (email !== demoUser.email) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Compare the provided password with the stored hash
    // bcrypt.compare handles the hashing internally
    const isPasswordValid = await bcrypt.compare(password, demoUser.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Create a JWT token that expires in 1 hour
    // The token payload contains the user's email and role
    const token = jwt.sign(
      { email: demoUser.email, role: demoUser.role },
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    // Send back the token and user info
    res.json({
      success: true,
      token: token,
      user: {
        email: demoUser.email,
        role: demoUser.role
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error occurred'
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Auth server is running' });
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
  console.log('Demo credentials: admin@test.com / 123456');
});
