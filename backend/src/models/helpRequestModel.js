// lightweight model helpers (mostly used via requestService)
const { knex } = require('../db/knex');

async function insert(row) {
  return await knex('help_requests').insert(row);
}

async function findById(id) {
  return await knex('help_requests').where({ id }).first();
}

async function findPendingOlderThan(isoDate) {
  return await knex('help_requests').where('status', 'pending').andWhere('created_at', '<=', isoDate).select('*');
}

async function update(id, data) {
  return await knex('help_requests').where({ id }).update(data);
}

module.exports = { insert, findById, findPendingOlderThan, update };
