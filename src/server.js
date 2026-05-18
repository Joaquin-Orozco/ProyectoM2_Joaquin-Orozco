#!/usr/bin/env node

require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || 'localhost';

const server = app.listen(PORT, HOST, () => {
  console.log(`
╔════════════════════════════════════════╗
║     MiniBlog API - Started 🚀         ║
╠════════════════════════════════════════╣
║ Server: http://${HOST}:${PORT}
║ Health: http://${HOST}:${PORT}/health
║ Docs:   http://${HOST}:${PORT}/api/docs
║ Env:    ${process.env.NODE_ENV || 'development'}
╚════════════════════════════════════════╝
  `);
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});
