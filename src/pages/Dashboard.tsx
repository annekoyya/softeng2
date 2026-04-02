
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

export default function DashboardPage() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const token = localStorage.getItem('token');

  const { data: employee } = useQuery({
    queryKey: ['employee', user.id],
    queryFn: async () => {
      const { data } = await axios.get(`${API_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return data;
    },
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-600 text-white p-6 shadow">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">Blue Lotus HR System</h1>
          <div className="flex items-center gap-4">
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-blue-200">{user.role}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">Welcome to Dashboard</h2>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Payroll - Admin/Accounting only */}
          {(user.role === 'Admin' || user.role === 'Accounting') && (
            <MenuCard
              title="Payroll"
              description="Manage payslips and salary"
              onClick={() => navigate('/payroll')}
            />
          )}

          {/* Leave Management - All users */}
          <MenuCard
            title="Leave Management"
            description="Submit and approve leave requests"
            onClick={() => navigate('/leaves')}
          />

          {/* Attendance - HR/Admin */}
          {(user.role === 'HR' || user.role === 'Admin') && (
            <MenuCard
              title="Attendance"
              description="Record daily attendance"
              onClick={() => navigate('/attendance')}
            />
          )}

          {/* Overtime - All users */}
          <MenuCard
            title="Overtime"
            description="Manage overtime requests"
            onClick={() => navigate('/overtime')}
          />

          {/* Holidays - HR/Admin */}
          {(user.role === 'HR' || user.role === 'Admin') && (
            <MenuCard
              title="Holidays"
              description="Manage holidays and special days"
              onClick={() => navigate('/holidays')}
            />
          )}

          {/* Employees - HR/Admin */}
          {(user.role === 'HR' || user.role === 'Admin') && (
            <MenuCard
              title="Employees"
              description="Manage employee records"
              onClick={() => navigate('/employees')}
            />
          )}

          {/* Evaluations - Admin */}
          {user.role === 'Admin' && (
            <MenuCard
              title="Evaluations"
              description="Create and manage evaluations"
              onClick={() => navigate('/evaluations')}
            />
          )}

          {/* Recruitment - HR */}
          {user.role === 'HR' && (
            <MenuCard
              title="Recruitment"
              description="Manage job vacancies and applicants"
              onClick={() => navigate('/recruitment')}
            />
          )}
        </div>
      </main>
    </div>
  );
}

function MenuCard({
  title,
  description,
  onClick,
}: {
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer text-left"
    >
      <h3 className="text-lg font-bold text-blue-600 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </button>
  );
}