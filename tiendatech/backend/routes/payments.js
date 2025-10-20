const express = require('express');
const mercadopago = require('mercadopago');

mercadopago.configure({ access_token: process.env.MP_ACCESS_TOKEN || '' });

const router = express.Router();

router.post('/create', async (req, res) => {
  try {
    const { items, payer } = req.body;
    const preference = {
      items,
      payer,
      back_urls: {
        success: process.env.BACK_URL_SUCCESS || 'http://localhost:5173/pago-exitoso',
        failure: process.env.BACK_URL_FAILURE || 'http://localhost:5173/pago-fallido',
        pending: process.env.BACK_URL_PENDING || 'http://localhost:5173/pago-pendiente'
      },
      auto_return: 'approved'
    };
    const mpRes = await mercadopago.preferences.create(preference);
    res.json({ id: mpRes.body.id, init_point: mpRes.body.init_point });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creando preferencia' });
  }
});

router.post('/webhook', (req, res) => {
  console.log('MP webhook', req.query, req.body);
  res.status(200).send('OK');
});

module.exports = router;
