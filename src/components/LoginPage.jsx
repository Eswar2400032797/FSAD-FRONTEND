import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudent } from '../context/StudentContext.jsx';
import { LogIn } from 'lucide-react';
import '../styles/LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [loginError, setLoginError] = useState('');
  const navigate = useNavigate();
  const { login, students } = useStudent();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError('');

    if (role === 'admin') {
      if (email === 'admin@school.com') {
        login('ADMIN001', email, 'admin');
        navigate('/admin');
      } else {
        setLoginError('Invalid admin credentials');
      }
    } else {
      const student = students.find((s) => s.email === email);
      if (student) {
        login(student.id, email, 'student');
        navigate(`/student/${student.id}`);
      } else {
        setLoginError('Student email not found');
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-icon">
            <LogIn size={40} />
          </div>
          <h1>Student Analytics System</h1>
          <p>Performance Tracking & Reporting</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="form-input"
            >
              <option value="student">Student</option>
              <option value="admin">Admin (Teacher)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="form-input"
              required
            />
          </div>

          {loginError && <div className="error-message">{loginError}</div>}

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

      </div>
    </div>
  );
};

export default LoginPage;
