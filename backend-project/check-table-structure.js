const mysql = require('mysql2');

// Connection to your 'iap' database
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'iap'
});

db.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    return;
  }
  console.log('Connected to iap database');

  // Check Department table structure
  db.query('DESCRIBE Department', (err, results) => {
    if (err) {
      console.error('Error describing Department table:', err);
    } else {
      console.log('Department table structure:');
      results.forEach(row => {
        console.log(`- ${row.Field}: ${row.Type} (${row.Null === 'YES' ? 'NULL' : 'NOT NULL'})`);
      });
    }
    
    // Also check if there's any data
    db.query('SELECT * FROM Department LIMIT 5', (err, results) => {
      if (err) {
        console.error('Error selecting from Department table:', err);
      } else {
        console.log('\nSample data in Department table:');
        console.log(results);
      }
      
      db.end();
    });
  });
});
