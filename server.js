const express = require('express');
const Gun = require('gun');
const https = require('https');

const app = express();
const port = process.env.PORT || 8765;
const SELF_URL = process.env.RENDER_EXTERNAL_URL || 'https://rzaka-relay.onrender.com';

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  next();
});

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    name: 'Rżąka Chat Relay',
    uptime: Math.floor(process.uptime()) + 's',
    info: 'GunDB relay server for Osiedle Rżąka neighborhood chat'
  });
});

const server = app.listen(port, () => {
  console.log(`Rżąka relay server running on port ${port}`);
  
  // Keep-alive ping co 10 minut — nie pozwól Render usnąć
  setInterval(() => {
    https.get(SELF_URL, (res) => {
      console.log(`[keep-alive] ping ${SELF_URL} → ${res.statusCode}`);
    }).on('error', (e) => {
      console.warn(`[keep-alive] ping failed: ${e.message}`);
    });
  }, 10 * 60 * 1000); // 10 minut
});

// Attach GunDB
Gun({ web: server, axe: false });
