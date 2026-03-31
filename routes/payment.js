const express = require('express');
const router = express.Router();

// DUMMY PAYMENT - Just simulate
router.post('/checkout', async (req, res) => {
  try {
    const { cardNumber, cardName, expiry, cvv, amount, items } = req.body;

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Basic dummy validation
    if (!cardNumber || cardNumber.length < 16) {
      return res.status(400).json({ success: false, message: 'Invalid card number' });
    }

    // Generate dummy transaction ID
    const txnId = 'TXN' + Date.now() + Math.floor(Math.random() * 1000);

    res.json({
      success: true,
      message: 'Payment Successful!',
      transactionId: txnId,
      amount: amount,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Payment failed' });
  }
});

module.exports = router;