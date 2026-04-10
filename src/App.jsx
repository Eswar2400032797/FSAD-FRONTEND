import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StudentProvider } from './context/StudentContext.jsx';
import LoginSignupPage from './pages/LoginSignupPage.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import './App.css';

function App() {
  return (
    <StudentProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LoginSignupPage />} />
          <Route path="/login" element={<LoginSignupPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/student/:studentId" element={<StudentDashboard />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </StudentProvider>
  );
}

export default App;
