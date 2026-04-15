const mysql = require('mysql2');

// Connection to MySQL server (without specifying database)
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: ''
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL server:', err);
    return;
  }
  console.log('Connected to MySQL server');

  // Create EPMS database
  connection.query('CREATE DATABASE IF NOT EXISTS EPMS', (err, result) => {
    if (err) {
      console.error('Error creating database:', err);
      return;
    }
    console.log('Database EPMS created or already exists');

    // Switch to EPMS database
    connection.changeUser({ database: 'EPMS' }, (err) => {
      if (err) {
        console.error('Error switching to EPMS database:', err);
        return;
      }
      console.log('Switched to EPMS database');

      // Create tables
      const createDepartmentTable = `
        CREATE TABLE IF NOT EXISTS Department (
          DepartementCode VARCHAR(10) PRIMARY KEY,
          DepartementName VARCHAR(100) NOT NULL,
          GrossSalary DECIMAL(10, 2) NOT NULL,
          TotalDeduction DECIMAL(10, 2) NOT NULL
        )
      `;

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
          DepartementCode VARCHAR(10),
          FOREIGN KEY (DepartementCode) REFERENCES Department(DepartementCode)
        )
      `;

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

      // Execute table creation
      connection.query(createDepartmentTable, (err) => {
        if (err) console.error('Error creating Department table:', err);
        else console.log('Department table created successfully');
      });

      connection.query(createEmployeeTable, (err) => {
        if (err) console.error('Error creating Employee table:', err);
        else console.log('Employee table created successfully');
      });

      connection.query(createSalaryTable, (err) => {
        if (err) console.error('Error creating Salary table:', err);
        else console.log('Salary table created successfully');
      });

      // Insert default departments
      const insertDepartments = `
        INSERT IGNORE INTO Department (DepartementCode, DepartementName, GrossSalary, TotalDeduction) VALUES
        ('CW', 'Carwash', 300000.00, 20000.00),
        ('ST', 'Stock', 200000.00, 5000.00),
        ('MC', 'Mechanic', 450000.00, 40000.00),
        ('ADMS', 'Administration Staff', 600000.00, 70000.00)
      `;

      connection.query(insertDepartments, (err, result) => {
        if (err) console.error('Error inserting default departments:', err);
        else console.log('Default departments inserted successfully');
        
        console.log('Database setup completed!');
        connection.end();
      });
    });
  });
});
