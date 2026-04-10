import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext.jsx';
import { Send, Star } from 'lucide-react';
import '../styles/StudentFeedback.css';

const StudentFeedback = ({ studentId }) => {
  const { currentUser } = useStudent();
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [feedbackType, setFeedbackType] = useState('general');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (feedback.trim() === '') {
      alert('Please enter your feedback');
      return;
    }

    // Store feedback in localStorage
    const feedbacks = JSON.parse(localStorage.getItem('studentFeedbacks') || '[]');
    feedbacks.push({
      studentId,
      studentName: currentUser?.name,
      email: currentUser?.email,
      type: feedbackType,
      rating,
      message: feedback,
      timestamp: new Date().toISOString(),
    });
    localStorage.setItem('studentFeedbacks', JSON.stringify(feedbacks));

    setSubmitted(true);
    setTimeout(() => {
      setFeedback('');
      setRating(5);
      setFeedbackType('general');
      setSubmitted(false);
      setShowForm(false);
    }, 2000);
  };

  return (
    <div className="student-feedback">
      {!showForm ? (
        <button className="feedback-button" onClick={() => setShowForm(true)}>
          💬 Send Feedback
        </button>
      ) : (
        <div className="feedback-form-container">
          <div className="feedback-header">
            <h3>📝 Student Feedback Form</h3>
            <button
              className="close-feedback"
              onClick={() => setShowForm(false)}
            >
              ✕
            </button>
          </div>

          {submitted ? (
            <div className="feedback-success">
              <div className="success-icon">✓</div>
              <h4>Thank You!</h4>
              <p>Your feedback has been submitted successfully.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="feedback-form">
              <div className="form-group">
                <label htmlFor="feedback-type">Feedback Type</label>
                <select
                  id="feedback-type"
                  value={feedbackType}
                  onChange={(e) => setFeedbackType(e.target.value)}
                >
                  <option value="general">General Feedback</option>
                  <option value="course">Course Content</option>
                  <option value="teaching">Teaching Quality</option>
                  <option value="materials">Learning Materials</option>
                  <option value="support">Support & Assistance</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Rating</label>
                <div className="rating-input">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`star ${rating >= star ? 'active' : ''}`}
                      onClick={() => setRating(star)}
                      title={`${star} stars`}
                    >
                      <Star size={24} fill={rating >= star ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                  <span className="rating-text">
                    {rating === 5 && 'Excellent'}
                    {rating === 4 && 'Good'}
                    {rating === 3 && 'Average'}
                    {rating === 2 && 'Poor'}
                    {rating === 1 && 'Very Poor'}
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="feedback-message">Your Feedback</label>
                <textarea
                  id="feedback-message"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Share your thoughts, suggestions, or concerns..."
                  rows="5"
                  className="feedback-textarea"
                />
                <span className="char-count">
                  {feedback.length}/500 characters
                </span>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-btn">
                  <Send size={18} />
                  Submit Feedback
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setShowForm(false)}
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

export default StudentFeedback;
