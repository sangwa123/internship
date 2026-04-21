const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'EPMS'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    return;
  }
  console.log('Connected to EPMS database');

  db.query('DESCRIBE Department', (err, results) => {
    if (err) {
      console.error('Error describing Department table:', err);
    } else {
      console.log('Department table structure:');
      results.forEach(row => {
        console.log(`- ${row.Field}: ${row.Type}`);
      });
    }

    db.end();
  });
});
