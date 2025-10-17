const axios = require('axios');
const logger = require('../utils/logger');

async function notifySupervisorConsole(helpRequest) {
  logger.info(`[NOTIFY] Supervisor - new help request: ${helpRequest.id}`);
  console.log(`>>> SUPERVISOR NOTIFY (console) - "${helpRequest.question}" (requestId=${helpRequest.id})`);
}

async function notifyWebhook(url, payload) {
  try {
    await axios.post(url, payload, { timeout: 5000 });
    logger.info('Webhook notify sent');
  } catch (err) {
    logger.error('Webhook notify failed:', err.message || err);
  }
}

async function notifyFollowUp(requestRecord, resolutionText) {
  // simulate sending follow-up text to the customer
  const name = requestRecord.customerName || 'customer';
  const msg = `AI Follow-up to ${name}: ${resolutionText}`;
  logger.info(`[FOLLOW-UP] ${msg}`);
  console.log(`>>> FOLLOW-UP (console): ${msg} (requestId=${requestRecord.id})`);
}

module.exports = { notifySupervisorConsole, notifyWebhook, notifyFollowUp };
