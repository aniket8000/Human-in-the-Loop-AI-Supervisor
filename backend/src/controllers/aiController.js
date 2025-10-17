const Joi = require('joi');
const aiService = require('../services/aiService');

// Schema to validate incoming call data
// Ensures 'question' is always provided, while customer details are optional
const receiveCallSchema = Joi.object({
  customerId: Joi.string().optional().allow(null, ''),
  customerName: Joi.string().optional().allow(null, ''),
  question: Joi.string().required()
});


// Controller to handle AI incoming call events
// Validates request body → forwards to aiService for processing
async function receiveCall(req, res) {
  const { error, value } = receiveCallSchema.validate(req.body);
  if (error) return res.status(400).json({ success: false, error: error.message });

  const { customerId, customerName, question } = value;

  // Pass data to AI service to decide whether to answer or escalate
  const result = await aiService.handleIncomingQuestion({ customerId, customerName, question });

  // Respond with the AI’s action/result
  res.json({ success: true, data: result });
}

module.exports = { receiveCall };
