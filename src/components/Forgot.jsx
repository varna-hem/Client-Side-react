// src/components/Forgot.jsx
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../index.css'; // ✅ Corrected path

const Forgot = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email.trim() && newPassword.trim()) {
      alert("Password reset successfully!");
      navigate('/login');
    } else {
      alert("Please fill in both fields.");
    }
  };

  return (
    <div className="forgot-container">
      <div className="forgot-left">
        <form className="forgot-form" onSubmit={handleSubmit}>
          <h2>Reset Password</h2>
          <input
            type="email"
            placeholder="Enter your Email ID"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button type="submit">Submit</button>
          <p className="back-link">
            <Link to="/login">Back to Login</Link>
          </p>
        </form>
      </div>

      <div
        className="forgot-right"
        style={{ backgroundImage: `url('/forgot.jpeg')` }}
      ></div>
    </div>
  );
};

export default Forgot;
