const { knex } = require('../db/knex');
const { v4: uuidv4 } = require('uuid');

// Fetch a single knowledge record by its question hash
// Used to check if the AI already "knows" the answer
async function findByHash(questionHash) {
  if (!questionHash) return null;
  return await knex('knowledge').where({ question_hash: questionHash }).first();
}

// Insert a new knowledge entry or update an existing one
// If the record exists → increment usage count and update fields
// If not → create a new record with initial usage_count = 1
async function upsertKnowledge({ questionHash, questionText, answerText, source = 'supervisor', tags = [] }) {
  if (!questionHash) throw new Error('questionHash required');
  const existing = await findByHash(questionHash);
  if (existing) {
    // Update existing entry with new info and increment usage
    await knex('knowledge').where({ question_hash: questionHash }).update({
      answer_text: answerText,
      question_text: questionText,
      source,
      tags: JSON.stringify(tags || []),
      usage_count: (existing.usage_count || 0) + 1,
      updated_at: knex.fn.now()
    });
    return await findByHash(questionHash);
  } else {
    // Create a new knowledge record for unseen question
    const id = uuidv4();
    await knex('knowledge').insert({
      id,
      question_hash: questionHash,
      question_text: questionText,
      answer_text: answerText,
      source,
      tags: JSON.stringify(tags || []),
      usage_count: 1,
      created_at: knex.fn.now(),
      updated_at: knex.fn.now()
    });
    return await findByHash(questionHash);
  }
}

// List all known Q&A entries in descending order of last update
async function listAll() {
  return await knex('knowledge').select('*').orderBy('updated_at', 'desc');
}

// Export CRUD-style helper methods for knowledge management
module.exports = { findByHash, upsertKnowledge, listAll };
