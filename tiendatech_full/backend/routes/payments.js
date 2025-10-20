const express = require('express');
const mercadopago = require('mercadopago');
const paypal = require('@paypal/checkout-server-sdk');
const router = express.Router();

mercadopago.configure({ access_token: process.env.MP_ACCESS_TOKEN || '' });

function paypalClient() {
  const clientId = process.env.PAYPAL_CLIENT_ID || '';
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET || '';
  let environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
  if (process.env.PAYPAL_MODE === 'live') {
    environment = new paypal.core.LiveEnvironment(clientId, clientSecret);
  }
  return new paypal.core.PayPalHttpClient(environment);
}

router.post('/mercadopago/create', async (req, res) => {
  try {
    const { items, payer } = req.body;
    const preference = { items, payer, back_urls: {
      success: process.env.BACK_URL_SUCCESS || 'http://localhost:3000/pago-exitoso',
      failure: process.env.BACK_URL_FAILURE || 'http://localhost:3000/pago-fallido',
      pending: process.env.BACK_URL_PENDING || 'http://localhost:3000/pago-pendiente'
    }, auto_return: 'approved' };
    const mpRes = await mercadopago.preferences.create(preference);
    res.json({ id: mpRes.body.id, init_point: mpRes.body.init_point });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creando preferencia MP' });
  }
});

router.post('/paypal/create', async (req, res) => {
  try {
    const { items, return_url, cancel_url } = req.body;
    const total = items.reduce((s, it) => s + Number(it.unit_price)*Number(it.quantity), 0).toFixed(2);
    const orderRequest = {
      intent: 'CAPTURE',
      purchase_units: [{ amount: { currency_code: 'USD', value: total } }],
      application_context: { return_url: return_url || process.env.BACK_URL_SUCCESS, cancel_url: cancel_url || process.env.BACK_URL_FAILURE }
    };
    const request = new paypal.orders.OrdersCreateRequest();
    request.requestBody(orderRequest);
    const client = paypalClient();
    const response = await client.execute(request);
    res.json({ id: response.result.id, links: response.result.links });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error creando orden PayPal' });
  }
});

router.post('/mercadopago/webhook', (req, res) => {
  console.log('MP webhook', req.query, req.body);
  res.status(200).send('OK');
});

router.post('/paypal/webhook', (req, res) => {
  console.log('PayPal webhook', req.body);
  res.status(200).send('OK');
});

module.exports = router;
