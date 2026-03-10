# Authentication Demo - Full Stack

A full-stack authentication demo with three independent apps sharing a common backend.

## Project Structure

```
/backend        - Express.js API server (JWT + bcrypt auth)
/web-app        - React web admin panel (Vite)
/mobile-app     - React Native mobile app (Expo)
```

## Running the Apps

### Backend (port 3000)
- Workflow: "Backend API" runs `cd backend && node server.js`
- Express server with JWT authentication
- Demo user: admin@test.com / 123456
- Endpoint: POST /api/auth/login

### Web App (port 5000)
- Workflow: "Start application" runs Vite dev server
- Vite proxies /api requests to backend on port 3000
- React app with Login and Dashboard pages

### Mobile App (port 8080)
- Workflow: "Mobile App Preview" runs Expo web with a reverse proxy
- `start-web.js` proxies /api to backend and everything else to Expo web (port 19006)
- React Native with Expo, rendered in web mode for Replit preview
- Uses React Navigation for screen routing
- Stores token with AsyncStorage
- Also supports `react-native-web` for browser rendering

## Dependencies

### Backend
- express, cors, jsonwebtoken, bcryptjs

### Web App
- react, react-dom, vite, @vitejs/plugin-react

### Mobile App
- expo, react-native, @react-navigation/native, @react-navigation/native-stack
- react-native-screens, react-native-safe-area-context
- @react-native-async-storage/async-storage

## Authentication Flow
1. User enters email/password
2. Client sends POST to /api/auth/login
3. Server validates credentials with bcrypt
4. Server returns JWT token on success
5. Client stores token (localStorage / AsyncStorage)
6. Client redirects to Dashboard
