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

  // Create Employee table
  const createEmployeeTable = `
    CREATE TABLE IF NOT EXISTS Employee (
      employeeNumber VARCHAR(20) PRIMARY KEY,
      FirstName VARCHAR(50) NOT NULL,
      LastName VARCHAR(50) NOT NULL,
      Position VARCHAR(100) NOT NULL,
      Address TEXT,
      Telephone VARCHAR(20),
      Gender ENUM('Male', 'Female', 'Other'),
      hiredDate DATE NOT NULL,
      department_id INT,
      FOREIGN KEY (department_id) REFERENCES Department(`department-id`)
    )
  `;

  db.query(createEmployeeTable, (err, result) => {
    if (err) {
      console.error('Error creating Employee table:', err);
    } else {
      console.log('Employee table created successfully');
    }
    
    // Also create Salary table
    const createSalaryTable = `
      CREATE TABLE IF NOT EXISTS Salary (
        id INT AUTO_INCREMENT PRIMARY KEY,
        GrossSalary DECIMAL(10, 2) NOT NULL,
        TotalDeduction DECIMAL(10, 2) NOT NULL,
        NetSalary DECIMAL(10, 2) NOT NULL,
        month VARCHAR(20) NOT NULL,
        employeeNumber VARCHAR(20) NOT NULL,
        FOREIGN KEY (employeeNumber) REFERENCES Employee(employeeNumber),
        INDEX idx_month (month),
        INDEX idx_employee (employeeNumber)
      )
    `;

    db.query(createSalaryTable, (err, result) => {
      if (err) {
        console.error('Error creating Salary table:', err);
      } else {
        console.log('Salary table created successfully');
      }
      
      db.end();
    });
  });
});
