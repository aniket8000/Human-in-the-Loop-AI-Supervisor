const express = require('express');
const router = express.Router();
const supervisorController = require('../controllers/supervisorController');

// endpoint used to simulate supervisor incoming webhook or manual action
router.post('/incoming', supervisorController.incomingWebhook);

module.exports = router;
