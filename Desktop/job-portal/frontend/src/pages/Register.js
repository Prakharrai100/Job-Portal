import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaEnvelope, FaLock, FaUser, FaBuilding, FaPhone } from 'react-icons/fa';
import authService from '../services/authService';

function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState('ROLE_CANDIDATE');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    // Recruiter fields
    companyName: '',
    companyDescription: '',
    website: '',
    // Candidate fields
    fullName: '',
    phone: '',
    skills: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match!');
      return;
    }

    if (role === 'ROLE_RECRUITER' && !formData.companyName) {
      toast.error('Company name is required for recruiters!');
      return;
    }

    setLoading(true);

    try {
      const registerData = {
        email: formData.email,
        password: formData.password,
        role: role,
      };

      if (role === 'ROLE_RECRUITER') {
        registerData.companyName = formData.companyName;
        registerData.companyDescription = formData.companyDescription;
        registerData.website = formData.website;
      } else if (role === 'ROLE_CANDIDATE') {
        registerData.fullName = formData.fullName;
        registerData.phone = formData.phone;
        registerData.skills = formData.skills;
      }

      await authService.register(registerData);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Create Account</h1>
          <p className="auth-subtitle">Join our job portal today</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Role Selection */}
          <div className="form-group">
            <label className="form-label">I am a:</label>
            <div className="grid grid-2">
              <button
                type="button"
                className={`btn ${role === 'ROLE_CANDIDATE' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setRole('ROLE_CANDIDATE')}
              >
                Job Seeker
              </button>
              <button
                type="button"
                className={`btn ${role === 'ROLE_RECRUITER' ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setRole('ROLE_RECRUITER')}
              >
                Recruiter
              </button>
            </div>
          </div>

          {/* Common Fields */}
          <div className="form-group">
            <label className="form-label">
              <FaEnvelope /> Email
            </label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <FaLock /> Password
            </label>
            <input
              type="password"
              name="password"
              className="form-control"
              placeholder="Enter password (min 6 characters)"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              <FaLock /> Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              className="form-control"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          {/* Recruiter Specific Fields */}
          {role === 'ROLE_RECRUITER' && (
            <>
              <div className="form-group">
                <label className="form-label">
                  <FaBuilding /> Company Name *
                </label>
                <input
                  type="text"
                  name="companyName"
                  className="form-control"
                  placeholder="Enter company name"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Company Description</label>
                <textarea
                  name="companyDescription"
                  className="form-control"
                  placeholder="Tell us about your company"
                  value={formData.companyDescription}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Website</label>
                <input
                  type="url"
                  name="website"
                  className="form-control"
                  placeholder="https://example.com"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          {/* Candidate Specific Fields */}
          {role === 'ROLE_CANDIDATE' && (
            <>
              <div className="form-group">
                <label className="form-label">
                  <FaUser /> Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  <FaPhone /> Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="+1234567890"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Skills</label>
                <input
                  type="text"
                  name="skills"
                  className="form-control"
                  placeholder="e.g., Java, Spring Boot, React"
                  value={formData.skills}
                  onChange={handleChange}
                />
              </div>
            </>
          )}

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="auth-footer">
          Already have an account? <Link to="/login">Login here</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
