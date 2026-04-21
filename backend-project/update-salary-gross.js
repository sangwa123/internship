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

  // Get all salary records with their employee and department info
  const query = `
    SELECT s.salaryID, s.employeeNumber, s.GrossSalary, e.DepartmentCode, d.GrossSalary as DeptGrossSalary
    FROM Salary s
    JOIN Employee e ON s.employeeNumber = e.employeeNumber
    LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
  `;

  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching salary records:', err);
      db.end();
      return;
    }

    console.log('Current salary records:', results);

    // Update each record with the department's gross salary
    results.forEach(record => {
      if (record.DeptGrossSalary && (!record.GrossSalary || record.GrossSalary == 0)) {
        const updateQuery = 'UPDATE Salary SET GrossSalary = ? WHERE salaryID = ?';
        db.query(updateQuery, [record.DeptGrossSalary, record.salaryID], (err, result) => {
          if (err) {
            console.error('Error updating salary record:', err);
          } else {
            console.log(`Updated salary ID ${record.salaryID} with GrossSalary ${record.DeptGrossSalary}`);
          }
        });
      }
    });

    setTimeout(() => {
      db.end();
      console.log('Update complete');
    }, 1000);
  });
});
