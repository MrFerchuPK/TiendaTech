const express = require('express');
const router = express.Router();

let products = [
  { id: 1, title: 'Mouse Gamer', price: 49.99, stock: 10 },
  { id: 2, title: 'Teclado Mecánico', price: 89.99, stock: 5 }
];

router.get('/', (req, res) => res.json(products));

router.post('/', (req, res) => {
  const { title, price, stock } = req.body;
  const id = products.length + 1;
  products.push({ id, title, price, stock });
  res.json({ id });
});

module.exports = router;
