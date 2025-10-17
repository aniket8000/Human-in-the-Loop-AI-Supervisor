const express = require('express');
const router = express.Router();
const db = require('../db/knex');
const logger = require('../utils/logger');

router.get('/', async (req, res) => {
  try {
    const knexInstance =
      typeof db === 'function' ? db : db.knex || db.default || db.getKnex?.() || null;

    if (!knexInstance) {
      throw new Error('Knex instance not found in db export');
    }

    const records = await knexInstance('knowledge')
      .select('id', 'question_text', 'answer_text', 'usage_count')
      .orderBy('id', 'desc');

    res.json({ success: true, data: records });
  } catch (err) {
    logger.error('Failed to fetch knowledge base', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

module.exports = router;
