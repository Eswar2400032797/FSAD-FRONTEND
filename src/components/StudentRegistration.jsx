import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext.jsx';
import '../styles/StudentRegistration.css';

const StudentRegistration = ({ onStudentAdded }) => {
  const { addStudentByAdmin, isValidEmail } = useStudent();

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    parentEmail: '',
    grade: '10A',
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [tempPassword, setTempPassword] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setMessage('');
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Student name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }

    if (!formData.parentEmail.trim()) {
      newErrors.parentEmail = 'Parent email is required';
    } else if (!isValidEmail(formData.parentEmail)) {
      newErrors.parentEmail = 'Invalid parent email format';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const result = addStudentByAdmin({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        parentEmail: formData.parentEmail,
        grade: formData.grade,
      });

      if (result.success) {
        setTempPassword(result.tempPassword);
        setMessage(
          `✓ Student "${formData.name}" added successfully!\n\nTemporary Password: ${result.tempPassword}\n\nPlease share this password with the student via email.`
        );
        setFormData({
          name: '',
          email: '',
          phone: '',
          parentEmail: '',
          grade: '10A',
        });

        if (onStudentAdded) {
          onStudentAdded(result.user);
        }

        setTimeout(() => {
          setShowForm(false);
          setMessage('');
          setTempPassword('');
        }, 5000);
      } else {
        setErrors({ submit: result.message });
      }
    } catch (error) {
      setErrors({ submit: 'Failed to add student. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(tempPassword);
    alert('Temporary password copied to clipboard!');
  };

  return (
    <div className="student-registration">
      {!showForm ? (
        <button className="add-student-button" onClick={() => setShowForm(true)}>
          ➕ Add New Student
        </button>
      ) : (
        <div className="registration-form-container">
          <div className="registration-header">
            <h3>Register New Student</h3>
            <button
              className="close-button"
              onClick={() => {
                setShowForm(false);
                setMessage('');
                setErrors({});
              }}
            >
              ✕
            </button>
          </div>

          {message && (
            <div className="registration-message">
              <div className="message-content">
                <p>{message}</p>
                {tempPassword && (
                  <button className="copy-button" onClick={copyToClipboard}>
                    📋 Copy Password
                  </button>
                )}
              </div>
            </div>
          )}

          {errors.submit && (
            <div className="registration-error">
              <p>{errors.submit}</p>
            </div>
          )}

          {!message && (
            <form onSubmit={handleSubmit} className="student-form">
              <div className="form-group">
                <label htmlFor="student-name">Student Name *</label>
                <input
                  id="student-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full name of student"
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="student-email">Email Address *</label>
                <input
                  id="student-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@school.com"
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="student-phone">Phone Number *</label>
                <input
                  id="student-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit phone number"
                  className={errors.phone ? 'error' : ''}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="parent-email">Parent/Guardian Email *</label>
                <input
                  id="parent-email"
                  type="email"
                  name="parentEmail"
                  value={formData.parentEmail}
                  onChange={handleChange}
                  placeholder="parent@email.com"
                  className={errors.parentEmail ? 'error' : ''}
                />
                {errors.parentEmail && <span className="error-text">{errors.parentEmail}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="grade">Grade/Class</label>
                <select
                  id="grade"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                >
                  <option value="10A">Grade 10-A</option>
                  <option value="10B">Grade 10-B</option>
                  <option value="11A">Grade 11-A</option>
                  <option value="11B">Grade 11-B</option>
                  <option value="12A">Grade 12-A</option>
                  <option value="12B">Grade 12-B</option>
                </select>
              </div>

              <div className="info-box">
                <p>ℹ️ A temporary password will be automatically generated and sent to the student's email.</p>
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="submit-button"
                  disabled={loading}
                >
                  {loading ? 'Adding Student...' : 'Add Student'}
                </button>
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => {
                    setShowForm(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      parentEmail: '',
                      grade: '10A',
                    });
                    setErrors({});
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default StudentRegistration;
