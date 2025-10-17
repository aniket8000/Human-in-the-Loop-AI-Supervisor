const path = require('path');
const fs = require('fs');

const envPath = path.join(__dirname, '..', '..', '..', '.env'); // root .env
// load minimal .env support
if (fs.existsSync(envPath)) {
  const envRaw = fs.readFileSync(envPath, 'utf8');
  envRaw.split(/\r?\n/).forEach(line => {
    const m = line.match(/^\s*([^=#]+)\s*=\s*(.*)?\s*$/);
    if (!m) return;
    const key = m[1].trim();
    let value = m[2] || '';
    // remove surrounding quotes if present
    value = value.replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1');
    process.env[key] = process.env[key] || value;
  });
}

module.exports = {
  DB_PATH: process.env.DB_PATH || path.join(__dirname, '..', 'data', 'app.db'),
  WORKER_INTERVAL_SECONDS: parseInt(process.env.WORKER_INTERVAL_SECONDS || '60', 10),
  REQUEST_TIMEOUT_SECONDS: parseInt(process.env.REQUEST_TIMEOUT_SECONDS || '300', 10), // demo default 5 minutes
  SUPERVISOR_WEBHOOK: process.env.SUPERVISOR_WEBHOOK || '',
  PORT: parseInt(process.env.PORT || '4000', 10)
};
