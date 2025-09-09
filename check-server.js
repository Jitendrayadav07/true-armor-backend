#!/usr/bin/env node

const http = require('http');

function checkServer() {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api-docs',
    method: 'GET',
    timeout: 5000
  };

  const req = http.request(options, (res) => {
    if (res.statusCode === 200 || res.statusCode === 301 || res.statusCode === 302) {
      console.log('✅ Server is running properly');
      console.log('📖 Swagger UI: http://localhost:3000/api-docs');
      console.log('🌐 Network access: http://10.240.1.38:3000/api-docs');
    } else {
      console.log(`⚠️  Server responded with status: ${res.statusCode}`);
    }
  });

  req.on('error', (err) => {
    console.log('❌ Server is not running or not accessible');
    console.log('Error:', err.message);
  });

  req.on('timeout', () => {
    console.log('⏰ Request timed out - server might be slow');
    req.destroy();
  });

  req.end();
}

// Check server status
checkServer();

// Check every 30 seconds
setInterval(checkServer, 30000);
