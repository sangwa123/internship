# Employee Payroll Management System (EPMS)

## Project Overview
The Employee Payroll Management System (EPMS) is a comprehensive web-based application developed for SmartPark, a company located in Rubavu District, western province of Rwanda. This system addresses the inefficiencies of manual, paper-based payroll management by providing a digital solution for employee and payroll management.

## Features

### Core Functionality
- **Employee Management**: Add, view, and manage employee records
- **Department Management**: Manage departments with salary structures
- **Salary Management**: Process and manage employee salaries
- **Payroll Reports**: Generate monthly payroll reports with department-wise summaries
- **Authentication**: Session-based login system
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### Technical Features
- **Full-stack Application**: React.js frontend with Node.js backend
- **Database Integration**: MySQL database with proper relationships
- **RESTful API**: Well-designed API endpoints for all operations
- **Modern UI**: Clean, professional interface using Tailwind CSS
- **Data Export**: Download payroll reports as CSV files

## Technology Stack

### Frontend
- **React.js 18** - Modern UI framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API communication
- **Lucide React** - Modern icon library
- **Vite** - Fast build tool and dev server

### Backend
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **MySQL** - Relational database management system
- **Express Session** - Session management
- **CORS** - Cross-origin resource sharing

## Project Structure

```
EPMS/
├── backend-project/          # Node.js backend application
│   ├── package.json
│   ├── server.js
│   ├── database-schema.sql
│   └── README.md
├── frontend-project/         # React.js frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmployeeManagement.jsx
│   │   │   ├── DepartmentManagement.jsx
│   │   │   ├── SalaryManagement.jsx
│   │   │   └── Reports.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
└── README.md                 # This file
```

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL Server
- Git

### Step 1: Database Setup

1. Create MySQL database:
   ```sql
   CREATE DATABASE EPMS;
   ```

2. Import the database schema:
   ```bash
   mysql -u root -p EPMS < backend-project/database-schema.sql
   ```

### Step 2: Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the backend server:
   ```bash
   npm start
   ```
   
   The backend will run on `http://localhost:5000`

### Step 3: Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend-project
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   
   The frontend will run on `http://localhost:3000`

## Default Data

### Login Credentials
- **Username**: admin
- **Password**: admin123

### Default Departments
The system includes 4 pre-configured departments:

| Code | Name | Gross Salary | Total Deduction |
|------|------|-------------|-----------------|
| CW | Carwash | 300,000 RWF | 20,000 RWF |
| ST | Stock | 200,000 RWF | 5,000 RWF |
| MC | Mechanic | 450,000 RWF | 40,000 RWF |
| ADMS | Administration Staff | 600,000 RWF | 70,000 RWF |

## Usage Guide

### 1. Initial Setup
1. Start both backend and frontend servers
2. Login with default credentials
3. Initialize default departments from the Department Management page
4. Add employees and assign them to departments

### 2. Managing Employees
- Navigate to Employee Management
- Click "Add Employee" to create new employee records
- Fill in all required information including department assignment

### 3. Processing Salaries
- Navigate to Salary Management
- Click "Add Salary Record"
- Select employee and month
- Enter gross salary and deductions (net salary is calculated automatically)

### 4. Generating Reports
- Navigate to Reports
- Select to desired month
- Click "Generate Report"
- View the report online or download as CSV

## API Endpoints

### Authentication
- `POST /api/login` - User authentication
- `POST /api/logout` - User logout
- `GET /api/auth-status` - Check authentication status

### Departments
- `POST /api/departments` - Create department
- `GET /api/departments` - List all departments
- `POST /api/init-departments` - Initialize default departments

### Employees
- `POST /api/employees` - Create employee
- `GET /api/employees` - List all employees

### Salaries
- `POST /api/salaries` - Create salary record
- `GET /api/salaries` - List all salary records
- `PUT /api/salaries/:id` - Update salary record
- `DELETE /api/salaries/:id` - Delete salary record

### Reports
- `GET /api/payroll-report/:month` - Generate monthly payroll report

## Security Considerations

- Change default login credentials in production
- Use environment variables for sensitive configuration
- Implement proper database user permissions
- Use HTTPS in production environments
- Regular security updates for dependencies

## License

This project is licensed under the MIT License.

---

**Developed for SmartPark, Rubavu District, Rwanda**  
*Employee Payroll Management System - Version 1.0*
