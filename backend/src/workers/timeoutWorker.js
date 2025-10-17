const logger = require('../utils/logger');
const { knex } = require('../db/knex');
const config = require('../config');
const requestService = require('../services/requestService');

let workerInterval = null;

function startTimeoutWorker() {
  const intervalSec = config.WORKER_INTERVAL_SECONDS || 60;
  logger.info(`Starting timeout worker: interval=${intervalSec}s, requestTimeout=${config.REQUEST_TIMEOUT_SECONDS}s`);
  
  // run now once
  _run().catch(err => logger.error('timeoutWorker initial run error', err));
  workerInterval = setInterval(() => {
    _run().catch(err => logger.error('timeoutWorker error', err));
  }, intervalSec * 1000);
}

async function _run() {
  const timeoutSec = config.REQUEST_TIMEOUT_SECONDS;
  const threshold = new Date(Date.now() - timeoutSec * 1000).toISOString();

  // find pending requests older than threshold
  const rows = await knex('help_requests')
    .where('status', 'pending')
    .andWhere('created_at', '<=', threshold)
    .select('*');

  if (!rows || rows.length === 0) return;

  logger.info(`timeoutWorker: found ${rows.length} timed-out requests`);
  for (const r of rows) {
    try {
      await requestService.markUnresolved(r.id, 'timed_out');
      console.log(`>>> TIMEOUT: request ${r.id} marked unresolved (timed_out)`);
    } catch (err) {
      logger.error('Failed to mark request unresolved', err);
    }
  }
}

function stopWorker() {
  if (workerInterval) clearInterval(workerInterval);
}

module.exports = { startTimeoutWorker, stopWorker };
