const { knex } = require('../db/knex');

async function findByHash(questionHash) {
  return await knex('knowledge').where({ question_hash: questionHash }).first();
}

async function insert(row) {
  return await knex('knowledge').insert(row);
}

async function updateByHash(questionHash, data) {
  return await knex('knowledge').where({ question_hash: questionHash }).update(data);
}

async function listAll() {
  return await knex('knowledge').select('*').orderBy('updated_at', 'desc');
}

module.exports = { findByHash, insert, updateByHash, listAll };
