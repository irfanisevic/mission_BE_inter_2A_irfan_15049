const db = require('../db/config');

const getAllCourses = (callback) => {
  db.query('SELECT * FROM courses', (err, results) => {
    if (err) return callback(err, null);
    callback(null, results);
  });
};

module.exports = { getAllCourses };
