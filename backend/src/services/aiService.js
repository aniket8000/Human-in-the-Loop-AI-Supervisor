const { normalizeQuestion } = require('../utils/normalize');
const knowledgeService = require('./knowledgeService');
const requestService = require('./requestService');
const notificationService = require('./notificationService');

async function handleIncomingQuestion({ customerId, customerName, question }) {
  const hash = normalizeQuestion(question);
  const kb = await knowledgeService.findByHash(hash);
  if (kb) {
    // AI knows answer
    return {
      action: 'respond',
      fromKnowledge: true,
      answer: kb.answer_text,
      knowledgeId: kb.id
    };
  } else {
    // create pending help request & notify supervisor
    const reqRecord = await requestService.createRequest({
      customerId,
      customerName,
      question,
      meta: { via: 'api' }
    });
    // notify supervisor (console / webhook)
    await notificationService.notifySupervisorConsole(reqRecord);
    if (process.env.SUPERVISOR_WEBHOOK) {
      await notificationService.notifyWebhook(process.env.SUPERVISOR_WEBHOOK, {
        type: 'help_request.created',
        payload: reqRecord
      });
    }
    return {
      action: 'escalate',
      message: 'Let me check with my supervisor and get back to you.',
      requestId: reqRecord.id
    };
  }
}

module.exports = { handleIncomingQuestion };
