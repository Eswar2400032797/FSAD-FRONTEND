import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext.jsx';
import { Edit2, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import StudentRegistration from './StudentRegistration.jsx';
import '../styles/StudentManager.css';

const StudentManager = () => {
  const { students, updateStudentAttendance, calculateOverallGPA, updateMarksAndGPA, deleteStudent } = useStudent();
  const [expandedStudent, setExpandedStudent] = useState(null);
  const [marksModal, setMarksModal] = useState({ show: false, studentId: null, subject: null, currentMarks: 0 });
  const [tempMarks, setTempMarks] = useState('');
  const [attendanceModal, setAttendanceModal] = useState({ show: false, studentId: null, currentAttendance: 0 });
  const [tempAttendance, setTempAttendance] = useState('');

  const handleStudentAdded = () => {
    // Refresh student list when new student is added
  };

  const openMarksModal = (studentId, subject, currentMarks) => {
    setMarksModal({ show: true, studentId, subject, currentMarks });
    setTempMarks(currentMarks.toString());
  };

  const closeMarksModal = () => {
    setMarksModal({ show: false, studentId: null, subject: null, currentMarks: 0 });
    setTempMarks('');
  };

  const openAttendanceModal = (studentId, currentAttendance) => {
    setAttendanceModal({ show: true, studentId, currentAttendance });
    setTempAttendance(currentAttendance.toString());
  };

  const closeAttendanceModal = () => {
    setAttendanceModal({ show: false, studentId: null, currentAttendance: 0 });
    setTempAttendance('');
  };

  const handleDeleteStudent = (studentId, studentName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to remove ${studentName}? This action cannot be undone.`
    );
    if (confirmDelete) {
      deleteStudent(studentId);
      alert(`${studentName} has been removed from the system.`);
    }
  };

  const saveAttendance = () => {
    const attendanceValue = tempAttendance === '' ? 0 : parseInt(tempAttendance) || 0;
    if (attendanceValue < 0 || attendanceValue > 100) {
      alert('Attendance must be between 0 and 100');
      return;
    }
    updateStudentAttendance(attendanceModal.studentId, attendanceValue);
    closeAttendanceModal();
  };

  const saveMarks = () => {
    const marksValue = tempMarks === '' ? 0 : parseInt(tempMarks) || 0;
    if (marksValue < 0 || marksValue > 100) {
      alert('Marks must be between 0 and 100');
      return;
    }
    const student = students.find((s) => s.id === marksModal.studentId);
    const updatedPerformance = student.performance.map((p) =>
      p.subject === marksModal.subject
        ? {
            ...p,
            marks: marksValue,
            percentage: marksValue,
          }
        : p
    );
    
    // Calculate the new GPA
    const newGPA = calculateOverallGPA(updatedPerformance);
    
    // Update both performance and GPA in a single operation
    updateMarksAndGPA(marksModal.studentId, updatedPerformance, newGPA);
    
    closeMarksModal();
  };

  const calculateSummaryStats = () => {
    if (students.length === 0) {
      return { avgCGPA: 0, avgAttendance: 0 };
    }
    const avgCGPA = (students.reduce((sum, s) => sum + s.overallGPA, 0) / students.length).toFixed(2);
    const avgAttendance = (students.reduce((sum, s) => sum + s.attendance, 0) / students.length).toFixed(1);
    return { avgCGPA, avgAttendance };
  };

  const summaryStats = calculateSummaryStats();

  return (
    <div className="student-manager">
      <div className="manager-header">
        <div className="header-left">
          <h2>Student Management</h2>
          <div className="manager-summary-stats">
            <div className="summary-stat">
              <span className="stat-label">Avg CGPA:</span>
              <span className="stat-value cgpa">{summaryStats.avgCGPA}</span>
            </div>
            <div className="summary-stat">
              <span className="stat-label">Avg Attendance:</span>
              <span className="stat-value attendance">{summaryStats.avgAttendance}%</span>
            </div>
            <div className="summary-stat">
              <span className="stat-label">Total Students:</span>
              <span className="stat-value">{students.length}</span>
            </div>
          </div>
        </div>
        <StudentRegistration onStudentAdded={handleStudentAdded} />
      </div>

      <div className="student-list">
        {students.map((student) => (
          <div key={student.id} className="student-item">
            <div
              className="student-header"
              onClick={() =>
                setExpandedStudent(
                  expandedStudent === student.id ? null : student.id
                )
              }
            >
              <div className="student-basic-info">
                <h3>{student.name}</h3>
                <p>{student.email}</p>
                <span className="student-id">ID: {student.id}</span>
              </div>
              <div className="student-quick-stats">
                <div className="quick-stat">
                  <strong>GPA: {student.overallGPA}</strong>
                </div>
                <div className="quick-stat">
                  <button
                    className="attendance-button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openAttendanceModal(student.id, student.attendance);
                    }}
                    title="Click to edit attendance"
                  >
                    Attendance: <span className="attendance-badge">{student.attendance}%</span>
                  </button>
                </div>
              </div>
              <button
                className="delete-button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteStudent(student.id, student.name);
                }}
                title="Remove student"
              >
                <Trash2 size={20} />
              </button>
              <div className="expand-icon">
                {expandedStudent === student.id ? (
                  <ChevronUp size={24} />
                ) : (
                  <ChevronDown size={24} />
                )}
              </div>
            </div>

            {expandedStudent === student.id && (
              <div className="student-details">
                <div className="details-section">
                  <h4>Performance</h4>
                  <table className="performance-table">
                    <thead>
                      <tr>
                        <th>Subject</th>
                        <th>Marks</th>
                        <th>Max Marks</th>
                        <th>Percentage</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {student.performance.map((perf) => (
                        <tr key={perf.subject}>
                          <td>{perf.subject}</td>
                          <td className="marks-cell">
                            <button 
                              className="marks-button"
                              onClick={() => openMarksModal(student.id, perf.subject, perf.marks)}
                              title="Click to edit marks"
                            >
                              {perf.marks}
                            </button>
                          </td>
                          <td>{perf.maxMarks}</td>
                          <td>
                            <span className={`percentage ${perf.percentage >= 80 ? 'high' : perf.percentage >= 60 ? 'medium' : 'low'}`}>
                              {perf.percentage}%
                            </span>
                          </td>
                          <td>
                            <button
                              className="edit-button"
                              onClick={() => openMarksModal(student.id, perf.subject, perf.marks)}
                              title="Edit marks"
                            >
                              <Edit2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="details-section">
                  <h4>Strengths & Weaknesses</h4>
                  <div className="strength-weakness">
                    <div className="strength-list">
                      <h5>Strengths:</h5>
                      {student.strengths?.map((strength, idx) => (
                        <span key={idx} className="tag strength-tag">
                          {strength}
                        </span>
                      ))}
                    </div>
                    <div className="weakness-list">
                      <h5>Areas for Improvement:</h5>
                      {student.weaknesses?.map((weakness, idx) => (
                        <span key={idx} className="tag weakness-tag">
                          {weakness}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Marks Input Modal */}
      {marksModal.show && (
        <div className="modal-overlay" onClick={closeMarksModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Marks</h3>
              <button className="modal-close" onClick={closeMarksModal}>✕</button>
            </div>
            <div className="modal-body">
              <p className="modal-label">Enter marks for <strong>{marksModal.subject}</strong></p>
              <input
                type="number"
                min="0"
                max="100"
                placeholder="Enter marks (0-100)"
                value={tempMarks}
                onChange={(e) => setTempMarks(e.target.value)}
                autoFocus
                className="marks-input-modal"
              />
              <div className="marks-hint">
                Valid range: 0 to 100
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-save" onClick={saveMarks}>
                Save Marks
              </button>
              <button className="btn-cancel" onClick={closeMarksModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Attendance Input Modal */}
      {attendanceModal.show && (
        <div className="modal-overlay" onClick={closeAttendanceModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Edit Attendance</h3>
              <button className="modal-close" onClick={closeAttendanceModal}>✕</button>
            </div>
            <div className="modal-body">
              <p className="modal-label">Enter attendance percentage for <strong>Student</strong></p>
              <input
                type="number"
                min="0"
                max="100"
                placeholder="Enter attendance (0-100)"
                value={tempAttendance}
                onChange={(e) => setTempAttendance(e.target.value)}
                autoFocus
                className="marks-input-modal"
              />
              <div className="marks-hint">
                Valid range: 0 to 100 (percentage)
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-save" onClick={saveAttendance}>
                Save Attendance
              </button>
              <button className="btn-cancel" onClick={closeAttendanceModal}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManager;
