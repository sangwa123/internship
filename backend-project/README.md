# EPMS Backend - Employee Payroll Management System

## Description
This is the backend server for the SmartPark Employee Payroll Management System (EPMS). It provides RESTful APIs for managing employees, departments, and salary records.

## Technology Stack
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Database
- **Express Session** - Session management
- **CORS** - Cross-origin resource sharing

## Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Database Setup**
   - Create a MySQL database named `EPMS`
   - Import the database schema:
     ```bash
     mysql -u root -p EPMS < database-schema.sql
     ```

4. **Configure Database Connection**
   - Update the database connection settings in `server.js` if needed:
   ```javascript
   const db = mysql.createConnection({
     host: 'localhost',
     user: 'root',
     password: 'your_password',
     database: 'EPMS'
   });
   ```

## Running the Server

1. **Development mode** (with auto-restart):
   ```bash
   npm run dev
   ```

2. **Production mode**:
   ```bash
   npm start
   ```

The server will start on port 5000 by default.

## API Endpoints

### Authentication
- `POST /api/login` - User login
- `POST /api/logout` - User logout
- `GET /api/auth-status` - Check authentication status

### Departments
- `POST /api/departments` - Create new department
- `GET /api/departments` - Get all departments
- `POST /api/init-departments` - Initialize default departments

### Employees
- `POST /api/employees` - Create new employee
- `GET /api/employees` - Get all employees

### Salaries
- `POST /api/salaries` - Create new salary record
- `GET /api/salaries` - Get all salary records
- `PUT /api/salaries/:id` - Update salary record
- `DELETE /api/salaries/:id` - Delete salary record

### Reports
- `GET /api/payroll-report/:month` - Generate monthly payroll report

## Default Login Credentials
- **Username**: admin
- **Password**: admin123

## Default Departments
The system includes 4 default departments:
- **CW** - Carwash (300,000 RWF gross, 20,000 RWF deduction)
- **ST** - Stock (200,000 RWF gross, 5,000 RWF deduction)
- **MC** - Mechanic (450,000 RWF gross, 40,000 RWF deduction)
- **ADMS** - Administration Staff (600,000 RWF gross, 70,000 RWF deduction)

## Project Structure
```
backend-project/
├── package.json
├── server.js
├── database-schema.sql
└── README.md
```

## Features
- Session-based authentication
- CRUD operations for employees, departments, and salaries
- Monthly payroll report generation
- RESTful API design
- Error handling and validation
- CORS enabled for frontend integration

## Security Notes
- Change default login credentials in production
- Use environment variables for sensitive data
- Implement proper input validation
- Use HTTPS in production

## License
This project is licensed under the MIT License.
