import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStudent } from '../context/StudentContext.jsx';
import { LogOut, TrendingUp, AlertCircle, CheckCircle, Edit2 } from 'lucide-react';
import StudentFeedback from '../components/StudentFeedback.jsx';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import '../styles/StudentDashboard.css';

const StudentDashboard = () => {
  const { studentId } = useParams();
  const { getStudentById, generateRecommendations, logout, updateStudentProfile } = useStudent();
  const navigate = useNavigate();
  const student = getStudentById(studentId);
  const [strengthsWeaknessesModal, setStrengthsWeaknessesModal] = useState(false);
  const [editStrengths, setEditStrengths] = useState(student?.strengths || []);
  const [editWeaknesses, setEditWeaknesses] = useState(student?.weaknesses || []);
  const [newStrength, setNewStrength] = useState('');
  const [newWeakness, setNewWeakness] = useState('');

  const openStrengthsWeaknessesModal = () => {
    setEditStrengths([...student.strengths] || []);
    setEditWeaknesses([...student.weaknesses] || []);
    setNewStrength('');
    setNewWeakness('');
    setStrengthsWeaknessesModal(true);
  };

  const closeStrengthsWeaknessesModal = () => {
    setStrengthsWeaknessesModal(false);
    setNewStrength('');
    setNewWeakness('');
  };

  const addStrength = () => {
    if (newStrength.trim() && !editStrengths.includes(newStrength.trim())) {
      setEditStrengths([...editStrengths, newStrength.trim()]);
      setNewStrength('');
    }
  };

  const addWeakness = () => {
    if (newWeakness.trim() && !editWeaknesses.includes(newWeakness.trim())) {
      setEditWeaknesses([...editWeaknesses, newWeakness.trim()]);
      setNewWeakness('');
    }
  };

  const removeStrength = (index) => {
    setEditStrengths(editStrengths.filter((_, i) => i !== index));
  };

  const removeWeakness = (index) => {
    setEditWeaknesses(editWeaknesses.filter((_, i) => i !== index));
  };

  const saveStrengthsWeaknesses = () => {
    updateStudentProfile(studentId, {
      strengths: editStrengths,
      weaknesses: editWeaknesses,
    });
    closeStrengthsWeaknessesModal();
  };

  if (!student) {
    return (
      <div className="error-container">
        <h2>Student not found</h2>
      </div>
    );
  }

  const avgPercentage =
    student.performance.reduce((sum, p) => sum + p.percentage, 0) /
    student.performance.length;

  const recommendations = generateRecommendations(student);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getPerformanceColor = (percentage) => {
    if (percentage >= 85) return '#2ecc71';
    if (percentage >= 70) return '#f39c12';
    return '#e74c3c';
  };

  const getPerformanceLevel = (percentage) => {
    if (percentage >= 85) return 'Excellent';
    if (percentage >= 70) return 'Good';
    return 'Needs Improvement';
  };

  return (
    <div className="student-dashboard">
      <header className="student-header">
        <div className="header-left">
          <h1>📚 Student Dashboard</h1>
          <p>Welcome, {student.name}</p>
        </div>
        <button onClick={handleLogout} className="logout-button">
          <LogOut size={20} />
          Logout
        </button>
      </header>

      <main className="student-content">
        {/* Profile Summary */}
        <section className="profile-section">
          <div className="profile-card">
            <div className="profile-info">
              <h2>{student.name}</h2>
              <div className="profile-details">
                <p>
                  <strong>ID:</strong> {student.id}
                </p>
                <p>
                  <strong>Grade:</strong> {student.grade}
                </p>
                <p>
                  <strong>Email:</strong> {student.email}
                </p>
              </div>
            </div>

            <div className="performance-cards">
              <div className="perf-card gpa-card">
                <h3>Overall GPA</h3>
                <p className="perf-value">{student.overallGPA}</p>
                <p className="perf-label">10.0 Scale</p>
              </div>
              <div className="perf-card percentage-card">
                <h3>Average Score</h3>
                <p className="perf-value">{avgPercentage.toFixed(1)}%</p>
                <p
                  className="perf-label"
                  style={{ color: getPerformanceColor(avgPercentage) }}
                >
                  {getPerformanceLevel(avgPercentage)}
                </p>
              </div>
              <div className="perf-card attendance-card">
                <h3>Attendance</h3>
                <p className="perf-value">{student.attendance}%</p>
                <p className="perf-label">Year to Date</p>
              </div>
            </div>
          </div>
        </section>

        {/* Subject Performance */}
        <section className="chart-section">
          <h2>Subject-wise Performance</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart
                data={student.performance}
                margin={{ top: 20, right: 30, left: 0, bottom: 80 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" angle={-45} textAnchor="end" height={100} />
                <YAxis domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f5f5f5',
                    border: '1px solid #ccc',
                    borderRadius: '8px',
                  }}
                />
                <Bar
                  dataKey="percentage"
                  fill="#3498db"
                  name="Score %"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="subject-details">
            {student.performance.map((subject) => (
              <div key={subject.subject} className="subject-detail-card">
                <div className="subject-header">
                  <h4>{subject.subject}</h4>
                  <span
                    className="performance-badge"
                    style={{
                      backgroundColor: getPerformanceColor(subject.percentage),
                    }}
                  >
                    {subject.percentage}%
                  </span>
                </div>
                <div className="progress-container">
                  <div className="progress-bar-bg">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${subject.percentage}%`,
                        backgroundColor: getPerformanceColor(subject.percentage),
                      }}
                    />
                  </div>
                </div>
                <p className="marks-info">
                  {subject.marks} / {subject.maxMarks} marks
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Performance Trend */}
        <section className="chart-section">
          <h2>Performance Trend</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={student.trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[60, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#f5f5f5',
                    border: '1px solid #ccc',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="avg"
                  stroke="#3498db"
                  dot={{ fill: '#3498db', r: 6 }}
                  activeDot={{ r: 8 }}
                  name="Average Score %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Strengths & Weaknesses */}
        <section className="analysis-section">
          <div className="analysis-section-header">
            <h2>Strengths & Areas for Improvement</h2>
            <button className="edit-strengths-button" onClick={openStrengthsWeaknessesModal}>
              <Edit2 size={18} />
              Edit
            </button>
          </div>
          <div className="analysis-grid">
            <div className="analysis-card strengths">
              <div className="analysis-header">
                <CheckCircle size={24} color="#2ecc71" />
                <h3>Your Strengths</h3>
              </div>
              <div className="analysis-content">
                {student.strengths && student.strengths.length > 0 ? (
                  <ul>
                    {student.strengths.map((strength, idx) => (
                      <li key={idx}>
                        <span className="strength-icon">✓</span>
                        {strength}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No strengths identified yet</p>
                )}
              </div>
            </div>

            <div className="analysis-card weaknesses">
              <div className="analysis-header">
                <AlertCircle size={24} color="#e74c3c" />
                <h3>Areas for Improvement</h3>
              </div>
              <div className="analysis-content">
                {student.weaknesses && student.weaknesses.length > 0 ? (
                  <ul>
                    {student.weaknesses.map((weakness, idx) => (
                      <li key={idx}>
                        <span className="weakness-icon">⚠</span>
                        {weakness}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No weaknesses identified</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Recommendations */}
        <section className="recommendations-section">
          <div className="recommendations-header">
            <TrendingUp size={28} color="#3498db" />
            <h2>Personalized Recommendations</h2>
          </div>
          <div className="recommendations-list">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="recommendation-item">
                <div className="rec-number">{idx + 1}</div>
                <p>{rec}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Action Items */}
        <section className="action-items-section">
          <h2>📋 Action Items</h2>
          <div className="action-items">
            {student.attendance < 90 && (
              <div className="action-item priority-high">
                <h4>Improve Attendance</h4>
                <p>
                  Current: {student.attendance}% | Target: 90%
                </p>
                <p className="action-desc">Attend all classes regularly to ensure continuity in learning.</p>
              </div>
            )}

            {student.performance.some((p) => p.percentage < 70) && (
              <div className="action-item priority-high">
                <h4>Focus on Weak Subjects</h4>
                <p>
                  Subjects needing improvement:{' '}
                  {student.performance
                    .filter((p) => p.percentage < 70)
                    .map((p) => p.subject)
                    .join(', ')}
                </p>
                <p className="action-desc">Create a study plan and seek additional help from teachers.</p>
              </div>
            )}

            <div className="action-item">
              <h4>Leverage Your Strengths</h4>
              <p>
                Your strong areas: {student.strengths?.join(', ')}
              </p>
              <p className="action-desc">
                Consider taking advanced courses or helping peer students in your strong areas.
              </p>
            </div>

            <div className="action-item">
              <h4>Maintain Your Progress</h4>
              <p>Review your trend chart to see your improvement over time.</p>
              <p className="action-desc">
                Keep up your good work and aim for consistent improvement.
              </p>
            </div>
          </div>
        </section>

        {/* Student Feedback Section */}
        <section className="feedback-section">
          <h2>📢 Share Your Feedback</h2>
          <p>Help us improve! Share your experience and suggestions with us.</p>
          <StudentFeedback studentId={studentId} />
        </section>

        {/* Strengths & Weaknesses Modal */}
        {strengthsWeaknessesModal && (
          <div className="strength-weakness-modal-overlay" onClick={closeStrengthsWeaknessesModal}>
            <div className="strength-weakness-modal" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Edit Strengths & Weaknesses</h3>
                <button className="modal-close" onClick={closeStrengthsWeaknessesModal}>✕</button>
              </div>
              <div className="modal-body">
                {/* Strengths Section */}
                <div className="sw-section">
                  <h4>Your Strengths</h4>
                  <div className="sw-input-group">
                    <input
                      type="text"
                      placeholder="Add a strength (e.g., Mathematical Skills)"
                      value={newStrength}
                      onChange={(e) => setNewStrength(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addStrength()}
                      className="sw-input"
                    />
                    <button className="sw-add-btn" onClick={addStrength}>Add</button>
                  </div>
                  <div className="sw-list">
                    {editStrengths.map((strength, idx) => (
                      <div className="sw-item" key={idx}>
                        <span>{strength}</span>
                        <button className="sw-remove" onClick={() => removeStrength(idx)}>✕</button>
                      </div>
                    ))}
                    {editStrengths.length === 0 && <p className="sw-empty">No strengths added yet.</p>}
                  </div>
                </div>

                {/* Weaknesses Section */}
                <div className="sw-section">
                  <h4>Areas for Improvement</h4>
                  <div className="sw-input-group">
                    <input
                      type="text"
                      placeholder="Add a weakness (e.g., Time Management)"
                      value={newWeakness}
                      onChange={(e) => setNewWeakness(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addWeakness()}
                      className="sw-input"
                    />
                    <button className="sw-add-btn" onClick={addWeakness}>Add</button>
                  </div>
                  <div className="sw-list">
                    {editWeaknesses.map((weakness, idx) => (
                      <div className="sw-item" key={idx}>
                        <span>{weakness}</span>
                        <button className="sw-remove" onClick={() => removeWeakness(idx)}>✕</button>
                      </div>
                    ))}
                    {editWeaknesses.length === 0 && <p className="sw-empty">No weaknesses added yet.</p>}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button className="modal-cancel" onClick={closeStrengthsWeaknessesModal}>Cancel</button>
                <button className="modal-save" onClick={saveStrengthsWeaknesses}>Save</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default StudentDashboard;
