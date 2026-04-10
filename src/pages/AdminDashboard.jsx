import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudent } from '../context/StudentContext.jsx';
import { LogOut, Users, BarChart3, FileText } from 'lucide-react';
import StudentManager from '../components/StudentManager.jsx';
import PerformanceAnalyzer from '../components/PerformanceAnalyzer.jsx';
import ReportGenerator from '../components/ReportGenerator.jsx';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const { logout, students } = useStudent();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const calculateStats = () => {
    const totalStudents = students.length;
    const avgGPA = (
      students.reduce((sum, s) => sum + s.overallGPA, 0) / students.length
    ).toFixed(2);
    const avgAttendance = (
      students.reduce((sum, s) => sum + s.attendance, 0) / students.length
    ).toFixed(1);
    const topPerformer = students.reduce((prev, current) =>
      current.overallGPA > prev.overallGPA ? current : prev
    );

    return { totalStudents, avgGPA, avgAttendance, topPerformer };
  };

  const stats = calculateStats();

  return (
    <div className="admin-dashboard">
      <header className="admin-header">
        <div className="header-content">
          <h1>📊 Admin Dashboard</h1>
          <p>Student Performance Analytics System</p>
        </div>
        <button onClick={handleLogout} className="logout-button">
          <LogOut size={20} />
          Logout
        </button>
      </header>

      <nav className="admin-nav">
        <button
          className={`nav-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <BarChart3 size={20} />
          Overview
        </button>
        <button
          className={`nav-button ${activeTab === 'students' ? 'active' : ''}`}
          onClick={() => setActiveTab('students')}
        >
          <Users size={20} />
          Students
        </button>
        <button
          className={`nav-button ${activeTab === 'analyze' ? 'active' : ''}`}
          onClick={() => setActiveTab('analyze')}
        >
          <BarChart3 size={20} />
          Analysis
        </button>
        <button
          className={`nav-button ${activeTab === 'reports' ? 'active' : ''}`}
          onClick={() => setActiveTab('reports')}
        >
          <FileText size={20} />
          Reports
        </button>
      </nav>

      <main className="admin-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <h2>Dashboard Overview</h2>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#3498db' }}>
                  <Users size={30} color="white" />
                </div>
                <div className="stat-info">
                  <h3>Total Students</h3>
                  <p className="stat-value">{stats.totalStudents}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#2ecc71' }}>
                  <BarChart3 size={30} color="white" />
                </div>
                <div className="stat-info">
                  <h3>Average CGPA</h3>
                  <p className="stat-value">{stats.avgGPA}</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#e74c3c' }}>
                  <BarChart3 size={30} color="white" />
                </div>
                <div className="stat-info">
                  <h3>Avg Attendance</h3>
                  <p className="stat-value">{stats.avgAttendance}%</p>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon" style={{ backgroundColor: '#f39c12' }}>
                  ⭐
                </div>
                <div className="stat-info">
                  <h3>Top Performer</h3>
                  <p className="stat-value" style={{ fontSize: '14px' }}>
                    {stats.topPerformer?.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="overview-details">
              <div className="detail-card">
                <h3>Performance Distribution</h3>
                <div className="performance-summary">
                  <div className="performance-item">
                    <span className="badge excellent">Excellent (8.5+)</span>
                    <p>
                      {
                        students.filter(
                          (s) => s.overallGPA >= 8.5
                        ).length
                      }{' '}
                      students
                    </p>
                  </div>
                  <div className="performance-item">
                    <span className="badge good">Good (7.0-8.4)</span>
                    <p>
                      {
                        students.filter(
                          (s) => s.overallGPA >= 7.0 && s.overallGPA < 8.5
                        ).length
                      }{' '}
                      students
                    </p>
                  </div>
                  <div className="performance-item">
                    <span className="badge average">Average (Below 7.0)</span>
                    <p>
                      {
                        students.filter((s) => s.overallGPA < 7.0).length
                      }{' '}
                      students
                    </p>
                  </div>
                </div>
              </div>

              <div className="detail-card">
                <h3>Quick Actions</h3>
                <div className="quick-actions">
                  <p>Use the navigation tabs above to:</p>
                  <ul>
                    <li>View and manage student records</li>
                    <li>Analyze individual performance</li>
                    <li>Generate comprehensive reports</li>
                    <li>Identify areas for improvement</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'students' && <StudentManager />}
        {activeTab === 'analyze' && <PerformanceAnalyzer />}
        {activeTab === 'reports' && <ReportGenerator />}
      </main>
    </div>
  );
};

export default AdminDashboard;
