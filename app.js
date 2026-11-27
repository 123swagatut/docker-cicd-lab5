'use strict';

const express = require('express');

const app = express();
const PORT = 4000;

app.get('/', (req, res) => {
  res.type('text').send('Hello World');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Listening on port ${PORT}`);
});
