import express from 'express';
import twilio from 'twilio';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// Initialize Twilio client
// NOTE: Set TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN in your .env file
const accountSid = process.env.TWILIO_ACCOUNT_SID || 'AC_mock';
const authToken = process.env.TWILIO_AUTH_TOKEN || 'mock_token';
const client = twilio(accountSid, authToken);

// Send WhatsApp Order Confirmation
router.post('/send-order-update', async (req, res) => {
  try {
    const { toPhoneNumber, orderId, status, customerName } = req.body;

    if (!toPhoneNumber || !orderId) {
      return res.status(400).json({ error: 'Phone number and Order ID are required' });
    }

    let messageBody = '';
    
    switch(status) {
      case 'CONFIRMED':
        messageBody = `Hi ${customerName || 'there'}! 🎉 Thank you for your purchase from SilkArt. Your order #${orderId} has been confirmed and is being carefully packaged.`;
        break;
      case 'SHIPPED':
        messageBody = `Great news ${customerName || ''}! 🚚 Your SilkArt order #${orderId} is out for delivery. You can track your package on our website.`;
        break;
      default:
        messageBody = `Update for SilkArt Order #${orderId}: Status is now ${status}.`;
    }

    // In a real environment, TWILIO_WHATSAPP_NUMBER would be something like 'whatsapp:+14155238886'
    const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886';
    const toNumber = `whatsapp:${toPhoneNumber}`;

    // If API keys are mock, we don't actually send to avoid crashing
    if (accountSid === 'AC_mock') {
        console.log(`[MOCK TWILIO] Sending to ${toNumber}: ${messageBody}`);
        return res.json({ success: true, message: 'Mock WhatsApp message sent', messageSid: 'SM_mock' });
    }

    const message = await client.messages.create({
      body: messageBody,
      from: fromNumber,
      to: toNumber
    });

    res.json({ success: true, messageSid: message.sid });
  } catch (error: any) {
    console.error('Twilio WhatsApp error:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
