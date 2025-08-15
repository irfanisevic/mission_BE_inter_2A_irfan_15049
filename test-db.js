const db = require('./db');

db.query('SELECT * FROM courses', (err, results) => {
  if (err) {
    console.error('Query error:', err);
    return;
  }
  console.log('Data courses:', results);
  process.exit();
});
