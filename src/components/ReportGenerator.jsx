import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext.jsx';
import { Download, FileText } from 'lucide-react';
import '../styles/ReportGenerator.css';

const ReportGenerator = () => {
  const { students, generateRecommendations } = useStudent();
  const [reportType, setReportType] = useState('individual');
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id);
  const [selectedGrade, setSelectedGrade] = useState('all');

  const selectedStudent = students.find((s) => s.id === selectedStudentId);

  const generateIndividualReport = (student) => {
    const avgPercentage =
      student.performance.reduce((sum, p) => sum + p.percentage, 0) /
      student.performance.length;

    const performanceLevel =
      avgPercentage >= 85
        ? 'Excellent'
        : avgPercentage >= 70
        ? 'Good'
        : 'Needs Improvement';

    return {
      student,
      avgPercentage: avgPercentage.toFixed(2),
      performanceLevel,
      recommendations: generateRecommendations(student),
    };
  };

  const generateClassReport = () => {
    const filteredStudents =
      selectedGrade === 'all'
        ? students
        : students.filter((s) => s.grade === selectedGrade);

    const totalStudents = filteredStudents.length;
    const avgGPA = (
      filteredStudents.reduce((sum, s) => sum + s.overallGPA, 0) /
      totalStudents
    ).toFixed(2);
    const avgAttendance = (
      filteredStudents.reduce((sum, s) => sum + s.attendance, 0) / totalStudents
    ).toFixed(1);

    const excellentCount = filteredStudents.filter(
      (s) => s.overallGPA >= 8.5
    ).length;
    const goodCount = filteredStudents.filter(
      (s) => s.overallGPA >= 7.0 && s.overallGPA < 8.5
    ).length;
    const needsHelpCount = filteredStudents.filter(
      (s) => s.overallGPA < 7.0
    ).length;

    return {
      totalStudents,
      avgGPA,
      avgAttendance,
      excellentCount,
      goodCount,
      needsHelpCount,
      students: filteredStudents,
    };
  };

  const downloadReport = (content, filename) => {
    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(content)
    );
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadIndividual = () => {
    const report = generateIndividualReport(selectedStudent);
    const content = `
STUDENT PERFORMANCE REPORT
========================================
Student Name: ${report.student.name}
Student ID: ${report.student.id}
Email: ${report.student.email}
Grade: ${report.student.grade}
Enrollment Date: ${report.student.enrollmentDate}

PERFORMANCE SUMMARY
========================================
Overall GPA: ${report.student.overallGPA}
Average Percentage: ${report.avgPercentage}%
Performance Level: ${report.performanceLevel}
Attendance: ${report.student.attendance}%

SUBJECT-WISE PERFORMANCE
========================================
${report.student.performance
  .map(
    (p) =>
      `${p.subject.padEnd(20)} ${p.marks}/${p.maxMarks} (${p.percentage}%)`
  )
  .join('\n')}

STRENGTHS
========================================
${report.student.strengths?.map((s) => `• ${s}`).join('\n')}

AREAS FOR IMPROVEMENT
========================================
${report.student.weaknesses?.map((w) => `• ${w}`).join('\n')}

RECOMMENDATIONS
========================================
${report.recommendations.map((r) => `• ${r}`).join('\n')}

Report Generated: ${new Date().toLocaleString()}
    `;

    downloadReport(
      content,
      `${selectedStudent.name.replace(/\s+/g, '_')}_Report.txt`
    );
  };

  const handleDownloadClass = () => {
    const report = generateClassReport();
    const content = `
CLASS PERFORMANCE REPORT
========================================
Generated: ${new Date().toLocaleString()}
Grade: ${selectedGrade === 'all' ? 'All Grades' : selectedGrade}

CLASS STATISTICS
========================================
Total Students: ${report.totalStudents}
Average GPA: ${report.avgGPA}
Average Attendance: ${report.avgAttendance}%

PERFORMANCE DISTRIBUTION
========================================
Excellent (8.5+ GPA): ${report.excellentCount} students
Good (7.0-8.4 GPA): ${report.goodCount} students
Needs Help (<7.0 GPA): ${report.needsHelpCount} students

STUDENT BREAKDOWN
========================================
${report.students
  .map(
    (s) =>
      `${s.name.padEnd(25)} GPA: ${s.overallGPA.toFixed(2)}  |  Attendance: ${s.attendance}%`
  )
  .join('\n')}

ACTION ITEMS
========================================
${report.needsHelpCount > 0 ? `• Focus on ${report.needsHelpCount} students who need additional support\n` : ''}
${report.avgAttendance < 90 ? '• Improve class attendance to reach 90% target\n' : ''}
• Recognize top performers: ${report.students.filter((s) => s.overallGPA >= 8.5).map((s) => s.name).join(', ')}
    `;

    downloadReport(content, `Class_Report_${selectedGrade}_${new Date().getTime()}.txt`);
  };

  return (
    <div className="report-generator">
      <h2>Report Generation</h2>

      <div className="report-type-selector">
        <button
          className={`type-button ${reportType === 'individual' ? 'active' : ''}`}
          onClick={() => setReportType('individual')}
        >
          <FileText size={20} />
          Individual Report
        </button>
        <button
          className={`type-button ${reportType === 'class' ? 'active' : ''}`}
          onClick={() => setReportType('class')}
        >
          <FileText size={20} />
          Class Report
        </button>
      </div>

      {reportType === 'individual' ? (
        <div className="report-section">
          <div className="report-controls">
            <div className="control-group">
              <label>Select Student:</label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} - {s.id}
                  </option>
                ))}
              </select>
            </div>
            <button onClick={handleDownloadIndividual} className="download-button">
              <Download size={20} />
              Download Report
            </button>
          </div>

          <div className="report-preview">
            <div className="report-card">
              <div className="report-header">
                <h3>{selectedStudent?.name}</h3>
                <p>{selectedStudent?.id}</p>
              </div>

              <div className="report-content">
                <div className="content-section">
                  <h4>Academic Performance</h4>
                  <div className="performance-grid">
                    <div className="perf-item">
                      <span className="label">Overall GPA:</span>
                      <span className="value">{selectedStudent?.overallGPA}</span>
                    </div>
                    <div className="perf-item">
                      <span className="label">Attendance:</span>
                      <span className="value">{selectedStudent?.attendance}%</span>
                    </div>
                    <div className="perf-item">
                      <span className="label">Grade:</span>
                      <span className="value">{selectedStudent?.grade}</span>
                    </div>
                  </div>
                </div>

                <div className="content-section">
                  <h4>Subject Performance</h4>
                  <div className="subject-list">
                    {selectedStudent?.performance.map((perf) => (
                      <div key={perf.subject} className="subject-item">
                        <div className="subject-name">{perf.subject}</div>
                        <div className="subject-progress">
                          <div
                            className="progress-bar"
                            style={{
                              width: `${perf.percentage}%`,
                              backgroundColor:
                                perf.percentage >= 80
                                  ? '#2ecc71'
                                  : perf.percentage >= 60
                                  ? '#f39c12'
                                  : '#e74c3c',
                            }}
                          />
                        </div>
                        <div className="subject-marks">
                          {perf.marks}/{perf.maxMarks} ({perf.percentage}%)
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="content-section">
                  <h4>Strengths</h4>
                  <div className="tags-container">
                    {selectedStudent?.strengths?.map((strength, idx) => (
                      <span key={idx} className="tag strength">
                        ✓ {strength}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="content-section">
                  <h4>Areas for Improvement</h4>
                  <div className="tags-container">
                    {selectedStudent?.weaknesses?.map((weakness, idx) => (
                      <span key={idx} className="tag weakness">
                        ⚠ {weakness}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="content-section">
                  <h4>Recommendations</h4>
                  <ul className="recommendations">
                    {generateRecommendations(selectedStudent).map(
                      (rec, idx) => (
                        <li key={idx}>{rec}</li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="report-section">
          <div className="report-controls">
            <div className="control-group">
              <label>Select Grade:</label>
              <select
                value={selectedGrade}
                onChange={(e) => setSelectedGrade(e.target.value)}
              >
                <option value="all">All Grades</option>
                <option value="10A">Grade 10A</option>
                <option value="10B">Grade 10B</option>
              </select>
            </div>
            <button onClick={handleDownloadClass} className="download-button">
              <Download size={20} />
              Download Class Report
            </button>
          </div>

          {(() => {
            const report = generateClassReport();
            return (
              <div className="report-preview">
                <div className="report-card">
                  <div className="report-header">
                    <h3>
                      Class Report -{' '}
                      {selectedGrade === 'all' ? 'All Grades' : selectedGrade}
                    </h3>
                  </div>

                  <div className="report-content">
                    <div className="content-section">
                      <h4>Class Statistics</h4>
                      <div className="stats-grid">
                        <div className="stat-box">
                          <div className="stat-label">Total Students</div>
                          <div className="stat-val">{report.totalStudents}</div>
                        </div>
                        <div className="stat-box">
                          <div className="stat-label">Average GPA</div>
                          <div className="stat-val">{report.avgGPA}</div>
                        </div>
                        <div className="stat-box">
                          <div className="stat-label">Average Attendance</div>
                          <div className="stat-val">{report.avgAttendance}%</div>
                        </div>
                      </div>
                    </div>

                    <div className="content-section">
                      <h4>Performance Distribution</h4>
                      <div className="distribution-container">
                        <div className="dist-item excellent">
                          <h5>Excellent</h5>
                          <p>{report.excellentCount} students</p>
                          <p className="percentage">
                            {((report.excellentCount / report.totalStudents) * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="dist-item good">
                          <h5>Good</h5>
                          <p>{report.goodCount} students</p>
                          <p className="percentage">
                            {((report.goodCount / report.totalStudents) * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="dist-item needs-help">
                          <h5>Needs Help</h5>
                          <p>{report.needsHelpCount} students</p>
                          <p className="percentage">
                            {((report.needsHelpCount / report.totalStudents) * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="content-section">
                      <h4>Student List</h4>
                      <table className="student-table">
                        <thead>
                          <tr>
                            <th>Name</th>
                            <th>GPA</th>
                            <th>Attendance</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {report.students.map((student) => (
                            <tr key={student.id}>
                              <td>{student.name}</td>
                              <td>{student.overallGPA.toFixed(2)}</td>
                              <td>{student.attendance}%</td>
                              <td>
                                <span
                                  className={`status ${
                                    student.overallGPA >= 8.5
                                      ? 'excellent'
                                      : student.overallGPA >= 7.0
                                      ? 'good'
                                      : 'needs-help'
                                  }`}
                                >
                                  {student.overallGPA >= 8.5
                                    ? 'Excellent'
                                    : student.overallGPA >= 7.0
                                    ? 'Good'
                                    : 'Needs Help'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
};

export default ReportGenerator;
