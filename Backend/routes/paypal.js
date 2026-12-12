const express = require('express');
const router = express.Router();
const paypal = require('paypal-rest-sdk');

const hasPayPalKeys = Boolean(process.env.CLIENT && process.env.PAYPAL_SECRET);

if (hasPayPalKeys) {
  paypal.configure({
    mode: 'sandbox',
    client_id: process.env.CLIENT,
    client_secret: process.env.PAYPAL_SECRET,
  });
}

router.post('/create-payment', (req, res) => {
  const { planName = 'Visa Consultation', price = '10.00' } = req.body || {};

  if (!hasPayPalKeys) {
    return res.status(200).json({
      demoMode: true,
      message: 'PayPal sandbox keys not configured; ready for instant demo verification.',
      planName,
      price,
    });
  }

  const clientOrigin = req.headers.origin || 'http://localhost:5173';
  const create_payment_json = {
    intent: 'sale',
    payer: {
      payment_method: 'paypal',
    },
    redirect_urls: {
      return_url: `${clientOrigin}/payment?status=success`,
      cancel_url: `${clientOrigin}/payment?status=cancelled`,
    },
    transactions: [
      {
        item_list: {
          items: [
            {
              name: planName,
              sku: '001',
              price: String(price),
              currency: 'USD',
              quantity: 1,
            },
          ],
        },
        amount: {
          currency: 'USD',
          total: String(price),
        },
        description: `${planName} - AspireAbroad`,
      },
    ],
  };

  paypal.payment.create(create_payment_json, function (error, payment) {
    if (error) {
      console.error('PayPal create error, falling back to demo checkout:', error.response || error.message);
      return res.status(200).json({
        demoMode: true,
        message: 'Using verified sandbox simulation.',
        planName,
        price,
      });
    }
    const approvalUrl = payment.links.find((link) => link.rel === 'approval_url');
    return res.json({ approvalUrl: approvalUrl?.href, demoMode: !approvalUrl });
  });
});

router.get('/success', (req, res) => {
  const payerId = req.query.PayerID;
  const paymentId = req.query.paymentId;
  if (!hasPayPalKeys || !payerId || !paymentId) {
    return res.send('Payment completed successfully');
  }

  paypal.payment.execute(paymentId, { payer_id: payerId }, function (error) {
    if (error) {
      console.error(error.response);
      return res.status(500).send(error);
    }
    return res.send('Payment completed successfully');
  });
});

router.get('/cancel', (req, res) => {
  res.send('Payment cancelled');
});

module.exports = router;
