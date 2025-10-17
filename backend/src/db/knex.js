const path = require('path');
const fs = require('fs');
const Knex = require('knex');
const configFile = require('../../knexfile');

// Load environment-specific database configuration (default: development)
const env = process.env.NODE_ENV || 'development';
const cfg = configFile[env];

// Ensure the local data directory exists for SQLite storage
const dataDir = path.join(__dirname, '..', '..', 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Initialize Knex instance for database queries and migrations
const knex = Knex(cfg);

// Run migrations on startup to ensure all required tables exist
async function initDb() {
  // run migrations
  const runMigrate = require('./migrate.js');
if (typeof runMigrate === 'function') {
  await runMigrate(knex);
}
}

// Export database connection and initializer
module.exports = { knex, initDb };
