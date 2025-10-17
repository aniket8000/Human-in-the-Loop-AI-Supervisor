// optional seeding - adds one sample KB entry
const { knex, initDb } = require('./knex');
const { v4: uuidv4 } = require('uuid');
const normalize = require('../utils/normalize');

(async function seed() {
  try {
    await initDb();
    const hash = normalize.normalizeQuestion('what are your hours');
    const existing = await knex('knowledge').where({ question_hash: hash }).first();
    if (!existing) {
      await knex('knowledge').insert({
        id: uuidv4(),
        question_hash: hash,
        question_text: 'What are your hours',
        answer_text: 'We are open 9am-7pm every day.',
        source: 'seed',
        tags: JSON.stringify(['hours']),
        usage_count: 1
      });
      console.log('Seeded knowledge: hours');
    } else {
      console.log('Seed already present');
    }
    process.exit(0);
  } catch (err) {
    console.error('Seed failed', err);
    process.exit(1);
  }
})();
