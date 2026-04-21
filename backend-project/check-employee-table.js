const mysql = require('mysql2');

// Connection to your 'EPMS' database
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

  // Check Employee table structure
  db.query('DESCRIBE Employee', (err, results) => {
    if (err) {
      console.error('Error describing Employee table:', err);
    } else {
      console.log('Employee table structure:');
      results.forEach(row => {
        console.log(`- ${row.Field}: ${row.Type} (${row.Null === 'YES' ? 'NULL' : 'NOT NULL'})`);
      });
    }
    
    db.end();
  });
});
