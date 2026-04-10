import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStudent } from '../context/StudentContext.jsx';
import '../styles/LoginSignupPage.css';

const LoginSignupPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [userType, setUserType] = useState('student'); // 'student' or 'admin'
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha());
  const [showPassword, setShowPassword] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    captcha: '',
  });

  const [signupForm, setSignupForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    parentEmail: '',
    grade: '10A',
    captcha: '',
  });

  const [adminSignupForm, setAdminSignupForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    captcha: '',
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login, registerStudent, registerAdmin } = useStudent();

  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
  }

  const handleRefreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password) => {
    return {
      isValid: password.length >= 8,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasDigit: /\d/.test(password),
      hasSpecialChar: /[!@#$%^&*]/.test(password),
    };
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm({ ...loginForm, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setMessage('');
    const newErrors = {};

    if (!loginForm.email) newErrors.email = 'Email is required';
    else if (!validateEmail(loginForm.email)) newErrors.email = 'Invalid email format';

    if (!loginForm.password) newErrors.password = 'Password is required';

    if (!loginForm.captcha) {
      newErrors.captcha = 'Please verify CAPTCHA';
    } else if (loginForm.captcha.toUpperCase() !== captchaCode) {
      newErrors.captcha = 'CAPTCHA verification failed';
      handleRefreshCaptcha();
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const result = login(loginForm.email, loginForm.password);

      if (result.success) {
        setMessage(result.message);
        setTimeout(() => {
          navigate(result.user.role === 'admin' ? '/admin' : `/student/${result.user.id}`);
        }, 1000);
      } else {
        setErrors({ submit: result.message });
      }
    } catch (error) {
      setErrors({ submit: 'Login failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    if (userType === 'student') {
      setSignupForm({ ...signupForm, [name]: value });
    } else {
      setAdminSignupForm({ ...adminSignupForm, [name]: value });
    }
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setMessage('');
    const newErrors = {};

    const formData = userType === 'student' ? signupForm : adminSignupForm;

    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format';

    if (!formData.password) newErrors.password = 'Password is required';
    else {
      const pwValidation = validatePassword(formData.password);
      if (!pwValidation.isValid) {
        newErrors.password =
          'Password must contain at least 8 characters including uppercase, lowercase, digit, and special character (!@#$%^&*)';
      }
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.phone) newErrors.phone = 'Phone number is required';

    if (userType === 'student' && !formData.parentEmail) {
      newErrors.parentEmail = 'Parent email is required';
    } else if (userType === 'student' && !validateEmail(formData.parentEmail)) {
      newErrors.parentEmail = 'Invalid parent email format';
    }

    if (!formData.captcha) {
      newErrors.captcha = 'Please verify CAPTCHA';
    } else if (formData.captcha.toUpperCase() !== captchaCode) {
      newErrors.captcha = 'CAPTCHA verification failed';
      handleRefreshCaptcha();
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      let result;
      if (userType === 'student') {
        result = registerStudent({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
          parentEmail: formData.parentEmail,
          grade: formData.grade,
        });
      } else {
        result = registerAdmin({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phone: formData.phone,
        });
      }

      if (result.success) {
        setMessage(result.message + ' You can now log in.');
        if (userType === 'student') {
          setSignupForm({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            phone: '',
            parentEmail: '',
            grade: '10A',
            captcha: '',
          });
        } else {
          setAdminSignupForm({
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            phone: '',
            captcha: '',
          });
        }
        handleRefreshCaptcha();
        setTimeout(() => {
          setIsLogin(true);
        }, 2000);
      } else {
        setErrors({ submit: result.message });
      }
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-signup-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>📚 Student Analytics System</h1>
          <p>Educational Performance Management Platform</p>
        </div>

        {/* Tab Navigation */}
        <div className="auth-tabs">
          <button
            className={`tab-button ${isLogin ? 'active' : ''}`}
            onClick={() => {
              setIsLogin(true);
              setErrors({});
              setMessage('');
            }}
          >
            Sign In
          </button>
          <button
            className={`tab-button ${!isLogin ? 'active' : ''}`}
            onClick={() => {
              setIsLogin(false);
              setErrors({});
              setMessage('');
            }}
          >
            Sign Up
          </button>
        </div>

        {/* Messages */}
        {message && <div className="success-message">{message}</div>}
        {errors.submit && <div className="error-message">{errors.submit}</div>}

        {/* Login Form */}
        {isLogin ? (
          <form onSubmit={handleLoginSubmit} className="auth-form">
            <h2>Welcome Back!</h2>
            <p>Sign in to access your dashboard</p>

            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                name="email"
                value={loginForm.email}
                onChange={handleLoginChange}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <div className="password-input-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={loginForm.password}
                  onChange={handleLoginChange}
                  placeholder="Enter your password"
                  className={errors.password ? 'error' : ''}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            {/* CAPTCHA */}
            <div className="captcha-section">
              <div className="captcha-code">
                <div className="captcha-display">{captchaCode}</div>
                <button type="button" onClick={handleRefreshCaptcha} className="refresh-captcha">
                  🔄
                </button>
              </div>
              <div className="form-group">
                <label htmlFor="login-captcha">Enter the code above</label>
                <input
                  id="login-captcha"
                  type="text"
                  name="captcha"
                  value={loginForm.captcha}
                  onChange={handleLoginChange}
                  placeholder="Verification code"
                  className={errors.captcha ? 'error' : ''}
                  maxLength="8"
                />
                {errors.captcha && <span className="error-text">{errors.captcha}</span>}
              </div>
            </div>

            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

          </form>
        ) : (
          /* Signup Form */
          <form onSubmit={handleSignupSubmit} className="auth-form">
            <h2>Create Account</h2>
            <p>Join our education platform</p>

            {/* User Type Selection */}
            <div className="user-type-selection">
              <label>
                <input
                  type="radio"
                  value="student"
                  checked={userType === 'student'}
                  onChange={(e) => {
                    setUserType(e.target.value);
                    setErrors({});
                    setMessage('');
                  }}
                />
                Student Registration
              </label>
              <label>
                <input
                  type="radio"
                  value="admin"
                  checked={userType === 'admin'}
                  onChange={(e) => {
                    setUserType(e.target.value);
                    setErrors({});
                    setMessage('');
                  }}
                />
                Admin Registration
              </label>
            </div>

            <div className="form-group">
              <label htmlFor="signup-name">Full Name</label>
              <input
                id="signup-name"
                type="text"
                name="name"
                value={userType === 'student' ? signupForm.name : adminSignupForm.name}
                onChange={handleSignupChange}
                placeholder="Enter your full name"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-email">Email Address</label>
              <input
                id="signup-email"
                type="email"
                name="email"
                value={userType === 'student' ? signupForm.email : adminSignupForm.email}
                onChange={handleSignupChange}
                placeholder="Enter your email"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-password">Password</label>
              <div className="password-input-wrapper">
                <input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={userType === 'student' ? signupForm.password : adminSignupForm.password}
                  onChange={handleSignupChange}
                  placeholder="Min 8 chars: Upper, lower, digit, special (!@#$%^&*)"
                  className={errors.password ? 'error' : ''}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              {errors.password && <span className="error-text">{errors.password}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-confirm">Confirm Password</label>
              <input
                id="signup-confirm"
                type="password"
                name="confirmPassword"
                value={userType === 'student' ? signupForm.confirmPassword : adminSignupForm.confirmPassword}
                onChange={handleSignupChange}
                placeholder="Re-enter your password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="signup-phone">Phone Number</label>
              <input
                id="signup-phone"
                type="tel"
                name="phone"
                value={userType === 'student' ? signupForm.phone : adminSignupForm.phone}
                onChange={handleSignupChange}
                placeholder="Enter your phone number"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && <span className="error-text">{errors.phone}</span>}
            </div>

            {/* Student-specific fields */}
            {userType === 'student' && (
              <>
                <div className="form-group">
                  <label htmlFor="signup-parent-email">Parent/Guardian Email</label>
                  <input
                    id="signup-parent-email"
                    type="email"
                    name="parentEmail"
                    value={signupForm.parentEmail}
                    onChange={handleSignupChange}
                    placeholder="Parent's email address"
                    className={errors.parentEmail ? 'error' : ''}
                  />
                  {errors.parentEmail && <span className="error-text">{errors.parentEmail}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="signup-grade">Grade/Class</label>
                  <select
                    id="signup-grade"
                    name="grade"
                    value={signupForm.grade}
                    onChange={handleSignupChange}
                  >
                    <option value="10A">Grade 10-A</option>
                    <option value="10B">Grade 10-B</option>
                    <option value="11A">Grade 11-A</option>
                    <option value="11B">Grade 11-B</option>
                    <option value="12A">Grade 12-A</option>
                    <option value="12B">Grade 12-B</option>
                  </select>
                </div>
              </>
            )}

            {/* CAPTCHA */}
            <div className="captcha-section">
              <div className="captcha-code">
                <div className="captcha-display">{captchaCode}</div>
                <button type="button" onClick={handleRefreshCaptcha} className="refresh-captcha">
                  🔄
                </button>
              </div>
              <div className="form-group">
                <label htmlFor="signup-captcha">Enter the code above</label>
                <input
                  id="signup-captcha"
                  type="text"
                  name="captcha"
                  value={userType === 'student' ? signupForm.captcha : adminSignupForm.captcha}
                  onChange={handleSignupChange}
                  placeholder="Verification code"
                  className={errors.captcha ? 'error' : ''}
                  maxLength="8"
                />
                {errors.captcha && <span className="error-text">{errors.captcha}</span>}
              </div>
            </div>

            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginSignupPage;
