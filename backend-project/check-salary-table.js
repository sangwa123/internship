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
  
  // Check if Salary table exists
  db.query('SHOW TABLES LIKE "Salary"', (err, results) => {
    if (err) {
      console.error('Error checking Salary table:', err);
    } else {
      console.log('Salary table exists:', results.length > 0);
      
      if (results.length > 0) {
        // Check Salary table structure
        db.query('DESCRIBE Salary', (err, results) => {
          if (err) {
            console.error('Error describing Salary table:', err);
          } else {
            console.log('Salary table structure:');
            console.log(results);
          }
          
          // Check if there's any data in Salary table
          db.query('SELECT * FROM Salary LIMIT 5', (err, results) => {
            if (err) {
              console.error('\nError querying Salary table:', err);
            } else {
              console.log('\nSalary table sample data:');
              console.log(results);
            }
            db.end();
          });
        });
      } else {
        console.log('Salary table does not exist');
        db.end();
      }
    }
  });
});
