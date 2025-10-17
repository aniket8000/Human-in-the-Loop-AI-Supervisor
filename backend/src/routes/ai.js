const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

// POST /api/ai/receive-call
// body: { customerId?, customerName?, question }
router.post('/receive-call', aiController.receiveCall);

module.exports = router;
