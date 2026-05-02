const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('API Jules berjalan');
});

app.get('/products', (req, res) => {
  const products = [
    { id: 1, name: 'Produk A' },
    { id: 2, name: 'Produk B' }
  ];
  res.json(products);
});

module.exports = app;
