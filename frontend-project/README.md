# EPMS Frontend - Employee Payroll Management System

## Description
This is the frontend application for the SmartPark Employee Payroll Management System (EPMS). It provides a modern, responsive web interface for managing employee payroll data.

## Technology Stack
- **React.js** - UI framework
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd frontend-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Development

1. **Start the development server**
   ```bash
   npm run dev
   ```

2. **Build for production**
   ```bash
   npm run build
   ```

The development server will start on port 3000 by default.

## Features

### Authentication
- Login page with session management
- Automatic logout functionality
- Protected routes for authenticated users

### Dashboard
- Overview of system statistics
- Quick action buttons
- System information display

### Employee Management
- Add new employees
- View employee list with details
- Employee information management
- Department assignment

### Department Management
- Add new departments
- View department list with salary structures
- Initialize default departments
- Automatic net salary calculation

### Salary Management
- Add salary records
- Edit existing salary records
- Delete salary records
- Automatic net salary calculation
- Employee assignment

### Reports
- Generate monthly payroll reports
- Download reports as CSV
- Department-wise summaries
- Total payroll calculations

## Project Structure
```
frontend-project/
├── public/
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Navbar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EmployeeManagement.jsx
│   │   ├── DepartmentManagement.jsx
│   │   ├── SalaryManagement.jsx
│   │   └── Reports.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Configuration

### Vite Configuration
The Vite configuration includes:
- React plugin
- Proxy setup for API calls to backend (port 5000)
- Development server on port 3000

### Tailwind CSS Configuration
- Custom color scheme with primary colors
- Responsive design utilities
- Modern UI components

## API Integration

The frontend communicates with the backend API using Axios:
- Base URL: `http://localhost:5000/api`
- Automatic authentication headers
- Error handling and user feedback

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## Browser Support

Modern browsers with ES6+ support:
- Chrome (60+)
- Firefox (60+)
- Safari (12+)
- Edge (79+)

## Environment Variables

Create a `.env` file in the root directory for environment-specific settings:

```env
VITE_API_URL=http://localhost:5000/api
```

## Build and Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Preview the build**
   ```bash
   npm run preview
   ```

3. **Deploy to production**
   - Upload the `dist` folder to your web server
   - Configure your server to serve the application

## Security Features

- Session-based authentication
- Protected routes
- Input validation
- XSS protection through React
- CSRF protection through session management

## Performance Optimizations

- Code splitting with React.lazy
- Optimized bundle size with Vite
- Efficient re-rendering with React hooks
- Lazy loading of components

## Accessibility

- Semantic HTML5 elements
- ARIA labels where appropriate
- Keyboard navigation support
- Screen reader compatibility

## License
This project is licensed under the MIT License.
