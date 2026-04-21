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

  // Add GrossSalary column to Salary table
  const alterQuery = 'ALTER TABLE Salary ADD COLUMN GrossSalary DECIMAL(10, 2) DEFAULT 0 AFTER employeeNumber';

  db.query(alterQuery, (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_FIELDNAME') {
        console.log('GrossSalary column already exists');
      } else {
        console.error('Error adding GrossSalary column:', err);
      }
    } else {
      console.log('GrossSalary column added successfully');
    }

    db.end();
  });
});
