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

  // Add TotalDeduction column to Department table
  const alterQuery = 'ALTER TABLE Department ADD COLUMN TotalDeduction DECIMAL(10, 2) DEFAULT 0 AFTER GrossSalary';
  
  db.query(alterQuery, (err, result) => {
    if (err) {
      console.error('Error adding TotalDeduction column:', err);
    } else {
      console.log('TotalDeduction column added successfully');
      
      // Update existing departments with default deductions
      const updateQuery = 'UPDATE Department SET TotalDeduction = ? WHERE DepartmentCode = ?';
      const departments = [
        ['20000.00', 'CW'],
        ['5000.00', 'ST'],
        ['40000.00', 'MC'],
        ['70000.00', 'ADMS']
      ];
      
      departments.forEach(dept => {
        db.query(updateQuery, dept, (err, result) => {
          if (err) {
            console.error('Error updating department:', err);
          } else {
            console.log(`Updated department ${dept[1]} with deduction ${dept[0]}`);
          }
        });
      });
    }
    
    db.end();
  });
});
