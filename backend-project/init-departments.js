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

  const departments = [
    ['CW', 'Carwash', 300000, 20000],
    ['ST', 'Stock', 200000, 5000],
    ['MC', 'Mechanic', 450000, 40000],
    ['ADMS', 'Administration Staff', 600000, 70000]
  ];
  
  const query = 'INSERT IGNORE INTO Department (DepartementCode, DepartementName, GrossSalary, TotalDeduction) VALUES (?, ?, ?, ?)';
  
  departments.forEach((dept, index) => {
    db.query(query, dept, (err, result) => {
      if (err) {
        console.error('Error inserting department:', err);
      } else {
        console.log(`Department ${dept[1]} inserted successfully`);
      }
      
      if (index === departments.length - 1) {
        console.log('All departments initialized!');
        db.end();
      }
    });
  });
});
