import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext.jsx';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import '../styles/PerformanceAnalyzer.css';

const COLORS = ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6'];

const PerformanceAnalyzer = () => {
  const { students } = useStudent();
  const [selectedStudent, setSelectedStudent] = useState(students[0]?.id);

  const currentStudent = students.find((s) => s.id === selectedStudent);

  const getClassPerformance = () => {
    return students.map((student) => ({
      name: student.name.split(' ')[0],
      gpa: student.overallGPA,
      attendance: student.attendance,
    }));
  };

  const getSubjectComparison = () => {
    const subjects = {};
    students.forEach((student) => {
      student.performance.forEach((perf) => {
        if (!subjects[perf.subject]) {
          subjects[perf.subject] = [];
        }
        subjects[perf.subject].push(perf.percentage);
      });
    });

    return Object.keys(subjects).map((subject) => ({
      subject: subject,
      average:
        subjects[subject].reduce((a, b) => a + b, 0) / subjects[subject].length,
      highest: Math.max(...subjects[subject]),
      lowest: Math.min(...subjects[subject]),
    }));
  };

  const getGradeDistribution = () => {
    const grades = {
      'A (90-100)': 0,
      'B (80-89)': 0,
      'C (70-79)': 0,
      'D (60-69)': 0,
      'F (Below 60)': 0,
    };

    students.forEach((student) => {
      student.performance.forEach((perf) => {
        if (perf.percentage >= 90) grades['A (90-100)']++;
        else if (perf.percentage >= 80) grades['B (80-89)']++;
        else if (perf.percentage >= 70) grades['C (70-79)']++;
        else if (perf.percentage >= 60) grades['D (60-69)']++;
        else grades['F (Below 60)']++;
      });
    });

    return Object.keys(grades).map((grade) => ({
      name: grade,
      value: grades[grade],
    }));
  };

  const classPerformance = getClassPerformance();
  const subjectComparison = getSubjectComparison();
  const gradeDistribution = getGradeDistribution();

  return (
    <div className="performance-analyzer">
      <h2>Performance Analysis</h2>

      <div className="analyzer-grid">
        <div className="chart-card">
          <h3>Class Performance Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={classPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="gpa" fill="#3498db" name="GPA" />
              <Bar dataKey="attendance" fill="#2ecc71" name="Attendance %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {gradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card full-width">
          <h3>Subject-wise Performance Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectComparison}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="subject" angle={-45} textAnchor="end" height={100} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="average" fill="#3498db" name="Class Average %" />
              <Bar dataKey="highest" fill="#2ecc71" name="Highest %" />
              <Bar dataKey="lowest" fill="#e74c3c" name="Lowest %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {currentStudent && (
          <div className="chart-card full-width">
            <div className="student-selector">
              <label>Select Student: </label>
              <select
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <h3>{currentStudent.name} - Performance Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={currentStudent.trend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[60, 100]} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="avg"
                  stroke="#3498db"
                  dot={{ fill: '#3498db', r: 6 }}
                  name="Average Score %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};

export default PerformanceAnalyzer;
