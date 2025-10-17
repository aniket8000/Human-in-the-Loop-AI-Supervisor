const { knex } = require('../db/knex');
const { v4: uuidv4 } = require('uuid');
const knowledgeService = require('./knowledgeService');
const notificationService = require('./notificationService');

async function createRequest({ customerId, customerName, question, meta }) {
  const id = uuidv4();
  await knex('help_requests').insert({
    id,
    customer_id: customerId || null,
    customer_name: customerName || null,
    question,
    meta: JSON.stringify(meta || {}),
    status: 'pending',
    created_at: knex.fn.now(),
    updated_at: knex.fn.now()
  });
  return getRequest(id);
}

async function getRequest(id) {
  const row = await knex('help_requests').where({ id }).first();
  if (!row) return null;
  return _mapRequestRow(row);
}

async function listRequests(filter = {}) {
  const q = knex('help_requests').select('*');
  if (filter.status) q.where({ status: filter.status });
  const rows = await q.orderBy('created_at', 'desc');
  return rows.map(_mapRequestRow);
}

async function resolveRequest(id, resolutionNote, supervisor = 'supervisor') {
  const now = knex.fn.now();
  const updated = await knex('help_requests').where({ id }).update({
    status: 'resolved',
    resolution_note: resolutionNote,
    assigned_to: supervisor,
    resolved_at: now,
    updated_at: now
  });
  // updated is number of rows
  if (!updated) return null;
  // upsert into KB
  const r = await getRequest(id);
  const questionHash = require('../utils/normalize').normalizeQuestion(r.question);
  await knowledgeService.upsertKnowledge({
    questionHash,
    questionText: r.question,
    answerText: resolutionNote,
    source: 'supervisor',
    tags: []
  });
  // notify customer (simulated)
  await notificationService.notifyFollowUp(r, resolutionNote);
  return getRequest(id);
}

async function markUnresolved(id, note = 'Timed out') {
  const updated = await knex('help_requests').where({ id }).update({
    status: 'unresolved',
    resolution_note: note,
    updated_at: knex.fn.now()
  });
  if (!updated) return null;
  return getRequest(id);
}

function _mapRequestRow(row) {
  return {
    id: row.id,
    customerId: row.customer_id,
    customerName: row.customer_name,
    question: row.question,
    meta: row.meta ? JSON.parse(row.meta) : {},
    status: row.status,
    assignedTo: row.assigned_to,
    resolutionNote: row.resolution_note,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    resolvedAt: row.resolved_at
  };
}

module.exports = { createRequest, getRequest, listRequests, resolveRequest, markUnresolved };
