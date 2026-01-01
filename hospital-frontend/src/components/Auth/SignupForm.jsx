// src/components/Auth/SignupForm.jsx (ICON REMOVED)

import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
// ⭐ REMOVED: import { IoHeartOutline } from "react-icons/io5/IoHeartOutline"; 
// Import the shared CSS file
import './auth-styles.css'; 

export default function SignupForm({ onToggleForm }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    type: "patient",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", formData);
      // ... existing success logic ...
      login(res.data.user);
      navigate(res.data.user.type === "patient" ? "/patient" : "/hospital");
    } catch (err) {
      alert(err.response?.data?.msg || "Signup failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-container"> 
      <div className="auth-card">
        
        {/* Header Section */}
        <div className="header">
          <div className="icon-wrapper">
            {/* ⭐ REPLACED with Unicode Emoji ⭐ */}
            <span className="logo-icon">❤️</span> 
          </div>
          <h1>Hospital Management System</h1>
          <p className="subtitle">Create your account</p>
        </div>
        
        {/* Form Fields - Applied auth-form class for vertical stacking */}
        <form onSubmit={handleSubmit} className="auth-form">
          
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="input-field" 
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="input-field"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
            required
          />
          
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="select-field"
          >
            <option value="patient">Patient</option>
            <option value="hospital">Hospital</option>
          </select>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className="primary-button"
          >
            {isSubmitting ? "Registering..." : "Signup"}
          </button>
        </form>
        
        {/* Footer Link - Applied footer-link and toggle-link classes */}
        <p className="footer-link">
          Already have an account?{" "}
          <span
            onClick={onToggleForm}
            className="toggle-link"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}