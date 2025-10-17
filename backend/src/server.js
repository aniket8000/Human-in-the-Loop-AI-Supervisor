require('express-async-errors');
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const { initDb } = require('./db/knex');
const config = require('./config');
const logger = require('./utils/logger');

// route imports
const aiRoutes = require('./routes/ai');
const helpRoutes = require('./routes/helpRequests');
const supervisorRoutes = require('./routes/supervisor');
const knowledgeRoutes = require('./routes/knowledgeRoutes');

const { startTimeoutWorker } = require('./workers/timeoutWorker');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(morgan('dev'));

// mount routes
app.use('/api/ai', aiRoutes);
app.use('/api/help-requests', helpRoutes);
app.use('/api/supervisor', supervisorRoutes);
app.use('/api/knowledge', knowledgeRoutes);

//  health check
app.get('/health', (req, res) => res.json({ ok: true, now: new Date().toISOString() }));

// global error handler
app.use((err, req, res, next) => {
  logger.error(err.stack || err.message || err);
  const status = err.status || 500;
  res.status(status).json({ success: false, error: err.message || 'internal_error' });
});

const PORT = process.env.PORT || 4000;

(async function start() {
  try {
    await initDb();
    startTimeoutWorker(); // background lifecycle worker
    app.listen(PORT, () => {
      logger.info(`Backend started on http://localhost:${PORT}`);
      console.log(`Backend started on http://localhost:${PORT}`);
    });
  } catch (err) {
    logger.error('Failed to start server', err);
    process.exit(1);
  }
})();
