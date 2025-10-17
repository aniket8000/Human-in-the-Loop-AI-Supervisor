const path = require('path');

module.exports = {
  development: {
    client: 'sqlite3',
    connection: {
      filename: path.join(__dirname, 'data', 'app.db')
    },
    useNullAsDefault: true,
    pool: { min: 1, max: 1 }
  }
};
