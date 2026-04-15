import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Download, Calendar, Filter } from 'lucide-react';

const Reports = () => {
  const [payrollData, setPayrollData] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const currentMonth = new Date().toISOString().slice(0, 7);

  useEffect(() => {
    setSelectedMonth(currentMonth);
  }, [currentMonth]);

  const generatePayrollReport = async () => {
    if (!selectedMonth) {
      setError('Please select a month');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.get(`/api/payroll-report/${selectedMonth}`);
      setPayrollData(response.data);
    } catch (error) {
      console.error('Error generating payroll report:', error);
      setError('Failed to generate payroll report');
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    if (payrollData.length === 0) {
      setError('No data to download');
      return;
    }

    // Create CSV content
    const headers = ['First Name', 'Last Name', 'Position', 'Department', 'Net Salary (RWF)'];
    const csvContent = [
      headers.join(','),
      ...payrollData.map(row => [
        row.FirstName,
        row.LastName,
        row.Position,
        row.DepartementName || 'N/A',
        row.NetSalary
      ].join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `payroll_report_${selectedMonth}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  };

  const calculateTotals = () => {
    return payrollData.reduce((acc, employee) => {
      return acc + parseFloat(employee.NetSalary);
    }, 0);
  };

  const groupByDepartment = () => {
    return payrollData.reduce((acc, employee) => {
      const dept = employee.DepartementName || 'Unassigned';
      if (!acc[dept]) {
        acc[dept] = [];
      }
      acc[dept].push(employee);
      return acc;
    }, {});
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Payroll Reports</h1>
        <p className="text-gray-600">Generate and view monthly payroll reports</p>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex items-center space-x-4">
            <div>
              <label htmlFor="month" className="block text-sm font-medium text-gray-700 mb-1">
                Select Month
              </label>
              <input
                type="month"
                id="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={generatePayrollReport}
              disabled={loading}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors duration-200 mt-6"
            >
              <Filter className="h-4 w-4 mr-2" />
              {loading ? 'Generating...' : 'Generate Report'}
            </button>
          </div>
          {payrollData.length > 0 && (
            <button
              onClick={downloadReport}
              className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-200"
            >
              <Download className="h-4 w-4 mr-2" />
              Download CSV
            </button>
          )}
        </div>

        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
            {error}
          </div>
        )}
      </div>

      {payrollData.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Employees</h3>
              <p className="text-3xl font-bold text-blue-600">{payrollData.length}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Payroll</h3>
              <p className="text-3xl font-bold text-green-600">
                {calculateTotals().toLocaleString()} RWF
              </p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Average Salary</h3>
              <p className="text-3xl font-bold text-purple-600">
                {Math.round(calculateTotals() / payrollData.length).toLocaleString()} RWF
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Payroll Report for {selectedMonth}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      First Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Position
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Net Salary
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {payrollData.map((employee, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {employee.FirstName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {employee.LastName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {employee.Position}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {employee.DepartementName || 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                        {parseFloat(employee.NetSalary).toLocaleString()} RWF
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td colSpan="4" className="px-6 py-4 text-sm font-medium text-gray-900">
                      Total
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-green-600">
                      {calculateTotals().toLocaleString()} RWF
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Department Summary</h2>
            <div className="space-y-4">
              {Object.entries(groupByDepartment()).map(([department, employees]) => {
                const deptTotal = employees.reduce((sum, emp) => sum + parseFloat(emp.NetSalary), 0);
                return (
                  <div key={department} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-medium text-gray-900">{department}</h3>
                        <p className="text-sm text-gray-600">{employees.length} employees</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-green-600">
                          {deptTotal.toLocaleString()} RWF
                        </p>
                        <p className="text-sm text-gray-600">
                          Avg: {Math.round(deptTotal / employees.length).toLocaleString()} RWF
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {payrollData.length === 0 && !loading && selectedMonth && (
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No payroll data found</h3>
          <p className="text-gray-600">
            No salary records found for {selectedMonth}. Please generate salary records for this month first.
          </p>
        </div>
      )}
    </div>
  );
};

export default Reports;
