const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'epms'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    return;
  }
  console.log('Connected to epms database');
  
  // Check Department table structure
  db.query('DESCRIBE Department', (err, results) => {
    if (err) {
      console.error('Error describing Department table:', err);
    } else {
      console.log('Department table structure:');
      console.log(results);
    }
  });
  
  // Check Employee table structure
  db.query('DESCRIBE Employee', (err, results) => {
    if (err) {
      console.error('Error describing Employee table:', err);
    } else {
      console.log('\nEmployee table structure:');
      console.log(results);
    }
  });
  
  // Check if Department table has any data
  db.query('SELECT * FROM Department LIMIT 5', (err, results) => {
    if (err) {
      console.error('\nError querying Department table:', err);
    } else {
      console.log('\nDepartment table sample data:');
      console.log(results);
    }
    db.end();
  });
});
