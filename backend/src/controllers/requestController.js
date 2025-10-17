const Joi = require('joi');
const requestService = require('../services/requestService');

// Schema for creating a new help request
// 'question' is required, customer details are optional
const createSchema = Joi.object({
  customerId: Joi.string().optional().allow(null, ''),
  customerName: Joi.string().optional().allow(null, ''),
  question: Joi.string().required(),
  meta: Joi.object().optional()
});

// Schema for resolving an existing help request
// Supervisor and resolution note are mandatory
const resolveSchema = Joi.object({
  resolution_note: Joi.string().required(),
  supervisor: Joi.string().required()
});

// Get all help requests, optionally filtered by status (pending/resolved/unresolved)
async function listRequests(req, res) {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  const list = await requestService.listRequests(filter);
  res.json({ success: true, data: list });
}

// Fetch a single help request by its ID
async function getRequest(req, res) {
  const id = req.params.id;
  const item = await requestService.getRequest(id);
  if (!item) return res.status(404).json({ success: false, error: 'not_found' });
  res.json({ success: true, data: item });
}

// Create a new help request when AI escalates a customer question
async function createRequest(req, res) {
  const { error, value } = createSchema.validate(req.body);
  if (error) return res.status(400).json({ success: false, error: error.message });
  const created = await requestService.createRequest(value);
  res.status(201).json({ success: true, data: created });
}

// Mark a request as resolved after supervisor provides an answer
// Also triggers knowledge base update in the service layer
async function resolveRequest(req, res) {
  const id = req.params.id;
  const { error, value } = resolveSchema.validate(req.body);
  if (error) return res.status(400).json({ success: false, error: error.message });
  const resolved = await requestService.resolveRequest(id, value.resolution_note, value.supervisor);
  if (!resolved) return res.status(404).json({ success: false, error: 'not_found' });
  res.json({ success: true, data: resolved });
}

// Mark a request as unresolved (either manually or by timeout)
async function unresolveRequest(req, res) {
  const id = req.params.id;
  const note = req.body.note || 'marked_unresolved';
  const updated = await requestService.markUnresolved(id, note);
  if (!updated) return res.status(404).json({ success: false, error: 'not_found' });
  res.json({ success: true, data: updated });
}

module.exports = { listRequests, getRequest, createRequest, resolveRequest, unresolveRequest };
