const express = require('express');
const Gun = require('gun');

const app = express();
const port = process.env.PORT || 8765;

// CORS — pozwól na połączenia z dowolnej domeny
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', '*');
  next();
});

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    name: 'Rżąka Chat Relay',
    info: 'GunDB relay server for Osiedle Rżąka neighborhood chat'
  });
});

const server = app.listen(port, () => {
  console.log(`Rżąka relay server running on port ${port}`);
});

// Attach GunDB to the server
Gun({ web: server, axe: false });
