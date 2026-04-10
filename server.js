const express = require('express');
const Gun = require('gun');
const https = require('https');
const path = require('path');

const app = express();
const port = process.env.PORT || 8765;
const SELF_URL = process.env.RENDER_EXTERNAL_URL || 'https://rzaka-relay.onrender.com';

// CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    name: 'Rżąka Chat Relay',
    uptime: Math.floor(process.uptime()) + 's',
    info: 'GunDB relay server for Osiedle Rżąka'
  });
});

const server = app.listen(port, () => {
  console.log(`Rżąka relay server running on port ${port}`);
  
  // Keep-alive ping co 10 minut
  setInterval(() => {
    https.get(SELF_URL, (res) => {
      console.log(`[keep-alive] ping → ${res.statusCode}`);
    }).on('error', (e) => {
      console.warn(`[keep-alive] ping failed: ${e.message}`);
    });
  }, 10 * 60 * 1000);
});

// GunDB z włączonym AXE i plikami do persystencji danych
const gun = Gun({
  web: server,
  file: 'gun-data',  // persystencja na dysku
  radisk: true,       // storage engine
  axe: true           // dystrybucja danych między peerami
});

console.log('GunDB relay ready with AXE + file persistence');
