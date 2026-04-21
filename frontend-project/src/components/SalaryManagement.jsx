import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, Plus, Edit2, Trash2, Save, X } from 'lucide-react';

const SalaryManagement = () => {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSalary, setEditingSalary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    GrossSalary: '',
    TotalDeduction: '',
    NetSalary: '',
    month: '',
    employeeNumber: ''
  });

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchSalaries = async () => {
    try {
      const response = await axios.get('/api/salaries');
      setSalaries(response.data);
    } catch (error) {
      console.error('Error fetching salaries:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await axios.get('/api/departments');
      setDepartments(response.data);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: value };

      // Auto-populate gross salary and deduction when employee is selected
      if (name === 'employeeNumber' && value && !editingSalary) {
        const selectedEmployee = employees.find(emp => emp.employeeNumber == value);
        if (selectedEmployee && selectedEmployee.DepartmentCode) {
          const department = departments.find(dept => dept.DepartmentCode === selectedEmployee.DepartmentCode);
          if (department) {
            newData.GrossSalary = department.GrossSalary.toString();
            newData.TotalDeduction = department.TotalDeduction ? department.TotalDeduction.toString() : '0';
            // Calculate net salary
            const gross = parseFloat(newData.GrossSalary) || 0;
            const deduction = parseFloat(newData.TotalDeduction) || 0;
            newData.NetSalary = (gross - deduction).toString();
          }
        }
      }

      // Calculate Net Salary when Gross Salary or Total Deduction changes
      if (name === 'GrossSalary' || name === 'TotalDeduction') {
        const gross = parseFloat(newData.GrossSalary) || 0;
        const deduction = parseFloat(newData.TotalDeduction) || 0;
        newData.NetSalary = (gross - deduction).toString();
      }

      return newData;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSalary) {
        await axios.put(`/api/salaries/${editingSalary.salaryID}`, formData);
      } else {
        await axios.post('/api/salaries', formData);
      }
      setShowForm(false);
      setEditingSalary(null);
      setFormData({
        GrossSalary: '',
        TotalDeduction: '',
        NetSalary: '',
        month: '',
        employeeNumber: ''
      });
      fetchSalaries();
    } catch (error) {
      console.error('Error saving salary:', error);
    }
  };

  const handleEdit = (salary) => {
    setEditingSalary(salary);
    setFormData({
      GrossSalary: salary.GrossSalary,
      TotalDeduction: salary.TotalDeduction,
      NetSalary: salary.NetSalary,
      month: salary.month,
      employeeNumber: salary.employeeNumber
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this salary record?')) {
      try {
        await axios.delete(`/api/salaries/${id}`);
        fetchSalaries();
      } catch (error) {
        console.error('Error deleting salary:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      GrossSalary: '',
      TotalDeduction: '',
      NetSalary: '',
      month: '',
      employeeNumber: ''
    });
    setShowForm(false);
    setEditingSalary(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-xl">Loading salary records...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Salary Management</h1>
          <p className="text-gray-600">Manage employee salary records and payments</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Salary Record
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            {editingSalary ? 'Edit Salary Record' : 'Add New Salary Record'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Employee
                </label>
                <select
                  name="employeeNumber"
                  value={formData.employeeNumber}
                  onChange={handleChange}
                  required
                  disabled={!!editingSalary}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
                >
                  <option value="">Select Employee</option>
                  {employees.map((employee) => (
                    <option key={employee.employeeNumber} value={employee.employeeNumber}>
                      {employee.FirstName} {employee.LastName} - {employee.Position}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Month
                </label>
                <input
                  type="month"
                  name="month"
                  value={formData.month}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gross Salary (RWF)
                </label>
                <input
                  type="number"
                  name="GrossSalary"
                  value={formData.GrossSalary}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total Deduction (RWF)
                </label>
                <input
                  type="number"
                  name="TotalDeduction"
                  value={formData.TotalDeduction}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Net Salary (RWF)
                </label>
                <input
                  type="number"
                  name="NetSalary"
                  value={formData.NetSalary}
                  readOnly
                  className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-700"
                />
              </div>
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200"
              >
                <Save className="h-4 w-4 mr-2" />
                {editingSalary ? 'Update' : 'Save'} Salary Record
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex items-center px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors duration-200"
              >
                <X className="h-4 w-4 mr-2" />
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Salary Records</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Position
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Month
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gross Salary
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Deduction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Net Salary
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {salaries.map((salary) => (
                <tr key={salary.salaryID} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {salary.FirstName} {salary.LastName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {salary.Position}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {salary.DepartmentName || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {salary.month}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {salary.GrossSalary ? parseFloat(salary.GrossSalary).toLocaleString() : '0'} RWF
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {salary.TotalDeduction ? parseFloat(salary.TotalDeduction).toLocaleString() : '0'} RWF
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                    {salary.NetSalary ? parseFloat(salary.NetSalary).toLocaleString() : '0'} RWF
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(salary)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(salary.salaryID)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {salaries.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No salary records found. Add your first salary record to get started.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SalaryManagement;
