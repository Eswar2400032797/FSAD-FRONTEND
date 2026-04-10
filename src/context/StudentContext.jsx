import React, { createContext, useContext, useState, useEffect } from 'react';

const StudentContext = createContext();

// Default data
const DEFAULT_REGISTERED_USERS = [
  {
    id: 'ADMIN001',
    name: 'Ms. Priya Singh',
    email: 'admin@school.com',
    password: 'Admin@123',
    phone: '9876543210',
    role: 'admin',
    registeredDate: '2024-01-15',
    isActive: true,
  },
];

const DEFAULT_STUDENTS = [
  {
    id: 'STU001',
    name: 'Aarav Sharma',
    email: 'aarav@school.com',
    password: 'Student@123',
    grade: '10A',
    enrollmentDate: '2023-06-15',
    phone: '9876543211',
    parentEmail: 'parent1@email.com',
    registeredDate: '2024-01-16',
    isActive: true,
    performance: [
      { subject: 'Mathematics', marks: 92, maxMarks: 100, percentage: 92 },
      { subject: 'English', marks: 85, maxMarks: 100, percentage: 85 },
      { subject: 'Science', marks: 88, maxMarks: 100, percentage: 88 },
      { subject: 'History', marks: 80, maxMarks: 100, percentage: 80 },
      { subject: 'Geography', marks: 87, maxMarks: 100, percentage: 87 },
    ],
    attendance: 94,
    overallGPA: 9.2,
    strengths: ['Mathematical Skills', 'Problem Solving', 'Analytical Thinking'],
    weaknesses: ['Public Speaking', 'Creative Writing'],
    trend: [
      { month: 'Aug', avg: 78 },
      { month: 'Sep', avg: 81 },
      { month: 'Oct', avg: 84 },
      { month: 'Nov', avg: 87 },
      { month: 'Dec', avg: 90 },
      { month: 'Jan', avg: 90 },
    ],
  },
  {
    id: 'STU002',
    name: 'Priya Patel',
    email: 'priya@school.com',
    password: 'Student@123',
    grade: '10A',
    enrollmentDate: '2023-06-15',
    phone: '9876543212',
    parentEmail: 'parent2@email.com',
    registeredDate: '2024-01-17',
    isActive: true,
    performance: [
      { subject: 'Mathematics', marks: 78, maxMarks: 100, percentage: 78 },
      { subject: 'English', marks: 92, maxMarks: 100, percentage: 92 },
      { subject: 'Science', marks: 75, maxMarks: 100, percentage: 75 },
      { subject: 'History', marks: 89, maxMarks: 100, percentage: 89 },
      { subject: 'Geography', marks: 84, maxMarks: 100, percentage: 84 },
    ],
    attendance: 92,
    overallGPA: 8.6,
    strengths: ['Language Skills', 'Communication', 'Literary Analysis'],
    weaknesses: ['Mathematics', 'Scientific Calculations'],
    trend: [
      { month: 'Aug', avg: 82 },
      { month: 'Sep', avg: 83 },
      { month: 'Oct', avg: 82 },
      { month: 'Nov', avg: 84 },
      { month: 'Dec', avg: 85 },
      { month: 'Jan', avg: 86 },
    ],
  },
  {
    id: 'STU003',
    name: 'Vikram Kumar',
    email: 'vikram@school.com',
    password: 'Student@123',
    grade: '10B',
    enrollmentDate: '2023-06-15',
    phone: '9876543213',
    parentEmail: 'parent3@email.com',
    registeredDate: '2024-01-18',
    isActive: true,
    performance: [
      { subject: 'Mathematics', marks: 70, maxMarks: 100, percentage: 70 },
      { subject: 'English', marks: 68, maxMarks: 100, percentage: 68 },
      { subject: 'Science', marks: 72, maxMarks: 100, percentage: 72 },
      { subject: 'History', marks: 65, maxMarks: 100, percentage: 65 },
      { subject: 'Geography', marks: 69, maxMarks: 100, percentage: 69 },
    ],
    attendance: 85,
    overallGPA: 6.9,
    strengths: ['Practical Work', 'Laboratory Skills'],
    weaknesses: ['Theory Understanding', 'Written Tests', 'Time Management'],
    trend: [
      { month: 'Aug', avg: 68 },
      { month: 'Sep', avg: 68 },
      { month: 'Oct', avg: 69 },
      { month: 'Nov', avg: 69 },
      { month: 'Dec', avg: 70 },
      { month: 'Jan', avg: 71 },
    ],
  },
];

export const StudentProvider = ({ children }) => {
  // Initialize state from localStorage or use default data
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('registeredUsers');
      return saved ? JSON.parse(saved) : DEFAULT_REGISTERED_USERS;
    } catch (error) {
      console.error('Error loading registeredUsers from localStorage:', error);
      return DEFAULT_REGISTERED_USERS;
    }
  });

  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem('students');
      return saved ? JSON.parse(saved) : DEFAULT_STUDENTS;
    } catch (error) {
      console.error('Error loading students from localStorage:', error);
      return DEFAULT_STUDENTS;
    }
  });

  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);

  // Save registeredUsers to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
    } catch (error) {
      console.error('Error saving registeredUsers to localStorage:', error);
    }
  }, [registeredUsers]);

  // Save students to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('students', JSON.stringify(students));
    } catch (error) {
      console.error('Error saving students to localStorage:', error);
    }
  }, [students]);

  // Validate email format
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validate password strength
  const validatePassword = (password) => {
    return {
      isValid: password.length >= 8,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasDigit: /\d/.test(password),
      hasSpecialChar: /[!@#$%^&*]/.test(password),
    };
  };

  // Generate temporary password for students added by admin
  const generateTempPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  };

  // Admin signup
  const registerAdmin = (adminData) => {
    const { name, email, password, phone } = adminData;

    if (!isValidEmail(email)) {
      return { success: false, message: 'Invalid email format' };
    }

    if (registeredUsers.some((u) => u.email === email)) {
      return { success: false, message: 'Admin account with this email already exists' };
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      return {
        success: false,
        message: 'Password must be at least 8 characters with uppercase, lowercase, digit, and special character',
      };
    }

    const newAdmin = {
      id: 'ADMIN' + Date.now(),
      name,
      email,
      password,
      phone,
      role: 'admin',
      registeredDate: new Date().toLocaleDateString(),
      isActive: true,
    };

    setRegisteredUsers([...registeredUsers, newAdmin]);
    return { success: true, message: 'Admin registration successful', user: newAdmin };
  };

  // Student signup (self-registration)
  const registerStudent = (studentData) => {
    const { name, email, password, phone, parentEmail, grade } = studentData;

    if (!isValidEmail(email)) {
      return { success: false, message: 'Invalid email format' };
    }

    if (students.some((s) => s.email === email) || registeredUsers.some((u) => u.email === email)) {
      return { success: false, message: 'Account with this email already exists' };
    }

    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
      return {
        success: false,
        message: 'Password must be at least 8 characters with uppercase, lowercase, digit, and special character',
      };
    }

    const newStudent = {
      id: 'STU' + Math.floor(Math.random() * 10000),
      name,
      email,
      password,
      grade: grade || '10A',
      enrollmentDate: new Date().toLocaleDateString(),
      phone,
      parentEmail,
      registeredDate: new Date().toLocaleDateString(),
      isActive: true,
      performance: [
        { subject: 'Mathematics', marks: 0, maxMarks: 100, percentage: 0 },
        { subject: 'English', marks: 0, maxMarks: 100, percentage: 0 },
        { subject: 'Science', marks: 0, maxMarks: 100, percentage: 0 },
        { subject: 'History', marks: 0, maxMarks: 100, percentage: 0 },
        { subject: 'Geography', marks: 0, maxMarks: 100, percentage: 0 },
      ],
      attendance: 0,
      overallGPA: 0,
      strengths: [],
      weaknesses: [],
      trend: [],
    };

    setStudents([...students, newStudent]);
    return { success: true, message: 'Student registration successful', user: newStudent };
  };

  // Admin adds student
  const addStudentByAdmin = (studentData) => {
    const { name, email, phone, parentEmail, grade } = studentData;

    if (!isValidEmail(email)) {
      return { success: false, message: 'Invalid email format' };
    }

    if (students.some((s) => s.email === email) || registeredUsers.some((u) => u.email === email)) {
      return { success: false, message: 'Student account with this email already exists' };
    }

    const tempPassword = generateTempPassword();

    const newStudent = {
      id: 'STU' + Math.floor(Math.random() * 10000),
      name,
      email,
      password: tempPassword,
      grade: grade || '10A',
      enrollmentDate: new Date().toLocaleDateString(),
      phone,
      parentEmail,
      registeredDate: new Date().toLocaleDateString(),
      isActive: true,
      performance: [
        { subject: 'Mathematics', marks: 0, maxMarks: 100, percentage: 0 },
        { subject: 'English', marks: 0, maxMarks: 100, percentage: 0 },
        { subject: 'Science', marks: 0, maxMarks: 100, percentage: 0 },
        { subject: 'History', marks: 0, maxMarks: 100, percentage: 0 },
        { subject: 'Geography', marks: 0, maxMarks: 100, percentage: 0 },
      ],
      attendance: 0,
      overallGPA: 0,
      strengths: [],
      weaknesses: [],
      trend: [],
    };

    setStudents([...students, newStudent]);

    return {
      success: true,
      message: 'Student added successfully',
      user: newStudent,
      tempPassword,
      notification: `Student ${name} added. Temporary password: ${tempPassword}. Please share via email.`,
    };
  };

  // Login
  const login = (email, password) => {
    // Check admin users
    const adminUser = registeredUsers.find((u) => u.email === email && u.role === 'admin');
    if (adminUser && adminUser.password === password && adminUser.isActive) {
      setCurrentUser({ id: adminUser.id, email, name: adminUser.name, role: 'admin' });
      setUserRole('admin');
      return { success: true, user: adminUser, message: 'Admin login successful' };
    }

    // Check student users
    const studentUser = students.find((s) => s.email === email);
    if (studentUser && studentUser.password === password && studentUser.isActive) {
      setCurrentUser({ id: studentUser.id, email, name: studentUser.name, role: 'student' });
      setUserRole('student');
      return { success: true, user: studentUser, message: 'Student login successful' };
    }

    return { success: false, message: 'Invalid credentials' };
  };

  const logout = () => {
    setCurrentUser(null);
    setUserRole(null);
  };

  const getStudentById = (id) => {
    return students.find((s) => s.id === id);
  };

  const updateStudentPerformance = (studentId, newPerformance) => {
    setStudents(
      students.map((s) =>
        s.id === studentId ? { ...s, performance: newPerformance } : s
      )
    );
  };

  const updateStudentAttendance = (studentId, newAttendance) => {
    setStudents(
      students.map((s) =>
        s.id === studentId ? { ...s, attendance: newAttendance } : s
      )
    );
  };

  const updateMarksAndGPA = (studentId, newPerformance, newGPA) => {
    setStudents(
      students.map((s) =>
        s.id === studentId 
          ? { ...s, performance: newPerformance, overallGPA: newGPA } 
          : s
      )
    );
  };

  const calculateOverallGPA = (performance) => {
    const total = performance.reduce((sum, p) => sum + p.percentage, 0);
    const gpa = (total / performance.length / 100) * 10;
    return parseFloat(gpa.toFixed(2));
  };

  const generateRecommendations = (student) => {
    const recommendations = [];
    const avgPercentage =
      student.performance.reduce((sum, p) => sum + p.percentage, 0) / student.performance.length;

    if (avgPercentage < 70) {
      recommendations.push('Focus on foundational concepts and seek additional tuition assistance');
    }

    if (student.attendance < 90) {
      recommendations.push('Improve attendance to at least 90% for better learning continuity');
    }

    student.weaknesses?.forEach((weakness) => {
      if (weakness.includes('Math')) {
        recommendations.push('Practice mathematical problems daily and use online resources');
      }
      if (weakness.includes('Writing')) {
        recommendations.push('Join writing workshops and practice essay writing regularly');
      }
      if (weakness.includes('Speaking')) {
        recommendations.push('Participate in group discussions and debate competitions');
      }
    });

    if (avgPercentage >= 85) {
      recommendations.push('Excellent performance! Consider pursuing advanced studies in your strong subjects');
    }

    return recommendations;
  };

  const getRemainingStudents = () => {
    return students;
  };

  const updateStudentProfile = (studentId, updates) => {
    setStudents(
      students.map((s) =>
        s.id === studentId ? { ...s, ...updates } : s
      )
    );
  };

  const deleteStudent = (studentId) => {
    setStudents(students.filter((s) => s.id !== studentId));
  };

  const value = {
    students,
    registeredUsers,
    currentUser,
    userRole,
    login,
    logout,
    registerAdmin,
    registerStudent,
    addStudentByAdmin,
    getStudentById,
    updateStudentPerformance,
    updateStudentAttendance,
    updateMarksAndGPA,
    calculateOverallGPA,
    generateRecommendations,
    getRemainingStudents,
    updateStudentProfile,
    deleteStudent,
    validatePassword,
    isValidEmail,
  };

  return (
    <StudentContext.Provider value={value}>{children}</StudentContext.Provider>
  );
};

export const useStudent = () => {
  const context = useContext(StudentContext);
  if (!context) {
    throw new Error('useStudent must be used within StudentProvider');
  }
  return context;
};
