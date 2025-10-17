// small runner you can call via npm run migrate
const { knex } = require('./knex');
const migrate = require('./migrate');

(async function run() {
  try {
    await migrate(knex);
    console.log('Migrations applied.');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed', err);
    process.exit(1);
  }
})();
