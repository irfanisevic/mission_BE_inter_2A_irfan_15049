const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',         
  password: '',         
  database: 'educourse' 
});

connection.connect((err) => {
  if (err) {
    console.error('Koneksi database gagal:', err);
    return;
  }
  console.log('Koneksi database berhasil!');
});

module.exports = connection;
