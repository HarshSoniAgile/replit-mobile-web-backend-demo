// =============================================
// MOBILE APP WEB PREVIEW SERVER
// =============================================
// This script does two things:
// 1. Starts the Expo web dev server on its default port (19006)
// 2. Runs a reverse proxy on port 8080 that:
//    - Forwards /api/* requests to the backend (port 3000)
//    - Forwards everything else to the Expo web server
// This allows the mobile app to run in Replit's web preview.
// =============================================

const { spawn } = require('child_process');
const http = require('http');
const net = require('net');

const PROXY_PORT = 8080;
const EXPO_PORT = 19006;
const BACKEND_PORT = 3000;

function proxyRequest(req, res, targetPort) {
  const options = {
    hostname: 'localhost',
    port: targetPort,
    path: req.url,
    method: req.method,
    headers: req.headers
  };

  const proxyReq = http.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res, { end: true });
  });

  proxyReq.on('error', (err) => {
    res.writeHead(502);
    res.end('Proxy error: ' + err.message);
  });

  req.pipe(proxyReq, { end: true });
}

function waitForPort(port, timeout = 60000) {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const check = () => {
      const socket = new net.Socket();
      socket.setTimeout(1000);
      socket.on('connect', () => {
        socket.destroy();
        resolve();
      });
      socket.on('error', () => {
        socket.destroy();
        if (Date.now() - start > timeout) {
          reject(new Error(`Timeout waiting for port ${port}`));
        } else {
          setTimeout(check, 500);
        }
      });
      socket.on('timeout', () => {
        socket.destroy();
        setTimeout(check, 500);
      });
      socket.connect(port, 'localhost');
    };
    check();
  });
}

console.log('Starting Expo web server...');
const expo = spawn('npx', ['expo', 'start', '--web', '--port', String(EXPO_PORT)], {
  cwd: __dirname,
  stdio: 'inherit',
  env: { ...process.env, BROWSER: 'none', CI: '1' }
});

expo.on('error', (err) => {
  console.error('Failed to start Expo:', err);
  process.exit(1);
});

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/api')) {
    proxyRequest(req, res, BACKEND_PORT);
  } else {
    proxyRequest(req, res, EXPO_PORT);
  }
});

server.on('upgrade', (req, socket, head) => {
  const options = {
    hostname: 'localhost',
    port: EXPO_PORT,
    path: req.url,
    method: req.method,
    headers: req.headers
  };

  const proxyReq = http.request(options);
  proxyReq.on('upgrade', (proxyRes, proxySocket, proxyHead) => {
    socket.write(
      `HTTP/1.1 101 Switching Protocols\r\n` +
      Object.entries(proxyRes.headers).map(([k, v]) => `${k}: ${v}`).join('\r\n') +
      '\r\n\r\n'
    );
    proxySocket.pipe(socket);
    socket.pipe(proxySocket);
  });
  proxyReq.on('error', () => socket.end());
  proxyReq.end();
});

waitForPort(EXPO_PORT, 90000).then(() => {
  server.listen(PROXY_PORT, '0.0.0.0', () => {
    console.log(`Mobile app web preview running on http://localhost:${PROXY_PORT}`);
  });
}).catch((err) => {
  console.error('Expo web server did not start in time:', err.message);
  console.log('Starting proxy anyway...');
  server.listen(PROXY_PORT, '0.0.0.0', () => {
    console.log(`Proxy running on http://localhost:${PROXY_PORT} (Expo may still be loading)`);
  });
});

process.on('SIGTERM', () => {
  expo.kill();
  server.close();
  process.exit(0);
});
