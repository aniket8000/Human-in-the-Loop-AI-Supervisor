// This endpoint simulates the external notification to the supervisor (for demo/testing).
// It simply logs the incoming payload and returns 200.
const logger = require('../utils/logger');

async function incomingWebhook(req, res) {
  logger.info('[SUPERVISOR WEBHOOK] incoming payload', req.body);
  res.json({ success: true, message: 'ok' });
}

module.exports = { incomingWebhook };
