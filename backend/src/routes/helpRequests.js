const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');

// list all or filter ?status=pending
router.get('/', requestController.listRequests);

// get by id
router.get('/:id', requestController.getRequest);

// create (admin or test)
router.post('/', requestController.createRequest);

// resolve request
router.post('/:id/resolve', requestController.resolveRequest);

// mark unresolved
router.post('/:id/unresolve', requestController.unresolveRequest);

module.exports = router;
