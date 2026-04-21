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

  // Check employees and their departments
  db.query('SELECT employeeNumber, FirstName, LastName, DepartmentCode FROM Employee', (err, employees) => {
    if (err) {
      console.error('Error fetching employees:', err);
    } else {
      console.log('Employees:', employees);
    }

    // Check departments
    db.query('SELECT DepartmentCode, DepartmentName, GrossSalary, TotalDeduction FROM Department', (err, departments) => {
      if (err) {
        console.error('Error fetching departments:', err);
      } else {
        console.log('Departments:', departments);
      }

      db.end();
    });
  });
});
