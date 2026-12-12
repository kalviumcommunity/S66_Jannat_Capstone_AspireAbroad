const express = require('express');
const router = express.Router();
const { getBotReply } = require('../utils/concierge');

router.post('/chat', async (req, res) => {
  try {
    const { message, history } = req.body || {};
    const clean = String(message || '').trim();
    if (!clean) {
      return res.status(400).json({ success: false, message: 'Please send a message to the Visa Concierge' });
    }
    if (clean.length > 1000) {
      return res.status(400).json({ success: false, message: 'Message is too long (max 1000 characters)' });
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter((h) => h && typeof h.text === 'string')
          .slice(-10)
          .map((h) => ({
            role: h.role === 'model' || h.sender === 'bot' ? 'model' : 'user',
            sender: h.sender,
            text: h.text.slice(0, 500),
          }))
      : [];

    const result = await getBotReply(clean, safeHistory);
    return res.status(200).json({ success: true, ...result });
  } catch (error) {
    console.error('Concierge chat error:', error);
    return res.status(500).json({ success: false, message: 'Concierge is temporarily unavailable' });
  }
});

module.exports = router;
