const express = require('express');
const router = express.Router();
// Placeholders for payment gateway integrations.
// Integrate Razorpay / Stripe SDKs and add webhook verification for production.

router.get('/demo', (req,res)=>{
  res.send('Payment demo endpoint. Integrate real gateways in routes/payment.js');
});

module.exports = router;
