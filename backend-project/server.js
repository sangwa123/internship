const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(session({
  secret: 'smartpark_epms_secret_key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000, httpOnly: true } // 24 hours
}));

// Database connection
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
});

// Middleware to check if user is authenticated
function isAuthenticated(req, res, next) {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).json({ message: 'Unauthorized - Please login' });
  }
}

// Login endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  console.log('Login attempt:', { username, password });
  
  // For demo purposes, using hardcoded credentials
  // In production, this should be validated against database
  if (username === 'admin' && password === 'admin123') {
    req.session.userId = 1;
    req.session.username = username;
    console.log('Login successful for:', username);
    res.json({ success: true, message: 'Login successful' });
  } else {
    console.log('Login failed for:', username);
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Logout endpoint
app.post('/api/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Logout failed' });
    }
    res.json({ message: 'Logout successful' });
  });
});

// Check authentication status
app.get('/api/auth-status', (req, res) => {
  if (req.session.userId) {
    res.json({ authenticated: true, username: req.session.username });
  } else {
    res.json({ authenticated: false });
  }
});

// Department endpoints
app.post('/api/departments', isAuthenticated, (req, res) => {
  const { DepartmentCode, DepartmentName, GrossSalary } = req.body;
  const query = 'INSERT INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)';
  
  db.query(query, [DepartmentCode, DepartmentName, GrossSalary], (err, result) => {
    if (err) {
      console.error('Error creating department:', err);
      res.status(500).json({ message: 'Error creating department' });
    } else {
      res.json({ message: 'Department created successfully', id: result.insertId });
    }
  });
});

app.get('/api/departments', isAuthenticated, (req, res) => {
  const query = 'SELECT DepartmentCode, DepartmentName, GrossSalary FROM Department';
  db.query(query, (err, results) => {
    if (err) {
      console.error('Error fetching departments:', err);
      res.status(500).json({ message: 'Error fetching departments' });
    } else {
      console.log('Departments query result:', results);
      res.json(results);
    }
  });
});

// Employee endpoints
app.post('/api/employees', isAuthenticated, (req, res) => {
  const { employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode } = req.body;
  const query = 'INSERT INTO Employee (employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';
  
  db.query(query, [employeeNumber, FirstName, LastName, Position, Address, Telephone, Gender, hiredDate, DepartmentCode], (err, result) => {
    if (err) {
      console.error('Error creating employee:', err);
      res.status(500).json({ message: 'Error creating employee' });
    } else {
      res.json({ message: 'Employee created successfully', id: result.insertId });
    }
  });
});

app.get('/api/employees', isAuthenticated, (req, res) => {
  const query = `
    SELECT e.*, d.DepartmentName 
    FROM Employee e 
    LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
  `;
  db.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ message: 'Error fetching employees' });
    } else {
      res.json(results);
    }
  });
});

// Salary endpoints
app.post('/api/salaries', isAuthenticated, (req, res) => {
  const { TotalDeduction, NetSalary, month, employeeNumber } = req.body;
  const query = 'INSERT INTO Salary (TotalDeduction, NetSalary, month, employeeNumber) VALUES (?, ?, ?, ?)';
  
  db.query(query, [TotalDeduction, NetSalary, month, employeeNumber], (err, result) => {
    if (err) {
      console.error('Error creating salary record:', err);
      res.status(500).json({ message: 'Error creating salary record' });
    } else {
      res.json({ message: 'Salary record created successfully', id: result.insertId });
    }
  });
});

app.get('/api/salaries', isAuthenticated, (req, res) => {
  const query = `
    SELECT s.*, e.FirstName, e.LastName, e.Position, d.DepartmentName 
    FROM Salary s 
    JOIN Employee e ON s.employeeNumber = e.employeeNumber 
    LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode
  `;
  db.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ message: 'Error fetching salaries' });
    } else {
      res.json(results);
    }
  });
});

app.put('/api/salaries/:id', isAuthenticated, (req, res) => {
  const { id } = req.params;
  const { TotalDeduction, NetSalary, month } = req.body;
  const query = 'UPDATE Salary SET TotalDeduction = ?, NetSalary = ?, month = ? WHERE salaryID = ?';
  
  db.query(query, [TotalDeduction, NetSalary, month, id], (err, result) => {
    if (err) {
      res.status(500).json({ message: 'Error updating salary record' });
    } else {
      res.json({ message: 'Salary record updated successfully' });
    }
  });
});

app.delete('/api/salaries/:id', isAuthenticated, (req, res) => {
  const { id } = req.params;
  const query = 'DELETE FROM Salary WHERE salaryID = ?';
  
  db.query(query, [id], (err, result) => {
    if (err) {
      res.status(500).json({ message: 'Error deleting salary record' });
    } else {
      res.json({ message: 'Salary record deleted successfully' });
    }
  });
});

// Monthly payroll report
app.get('/api/payroll-report/:month', isAuthenticated, (req, res) => {
  const { month } = req.params;
  const query = `
    SELECT e.FirstName, e.LastName, e.Position, d.DepartmentName, s.NetSalary 
    FROM Salary s 
    JOIN Employee e ON s.employeeNumber = e.employeeNumber 
    LEFT JOIN Department d ON e.DepartmentCode = d.DepartmentCode 
    WHERE s.month = ?
    ORDER BY d.DepartmentName, e.LastName
  `;
  
  db.query(query, [month], (err, results) => {
    if (err) {
      res.status(500).json({ message: 'Error generating payroll report' });
    } else {
      res.json(results);
    }
  });
});

// Initialize departments with default data
app.post('/api/init-departments', isAuthenticated, (req, res) => {
  const departments = [
    ['CW', 'Carwash', 300000],
    ['ST', 'Stock', 200000],
    ['MC', 'Mechanic', 450000],
    ['ADMS', 'Administration Staff', 600000]
  ];
  
  const query = 'INSERT IGNORE INTO Department (DepartmentCode, DepartmentName, GrossSalary) VALUES (?, ?, ?)';
  
  departments.forEach(dept => {
    db.query(query, dept, (err, result) => {
      if (err) {
        console.error('Error inserting department:', err);
      }
    });
  });
  
  res.json({ message: 'Departments initialized successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
