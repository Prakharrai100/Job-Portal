import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaBriefcase, FaSignOutAlt, FaUser } from 'react-icons/fa';
import authService from '../services/authService';

function Navbar() {
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand">
          <FaBriefcase />
          Job Portal
        </Link>

        <ul className="navbar-menu">
          <li>
            <Link to="/" className="navbar-link">Browse Jobs</Link>
          </li>

          {isAuthenticated ? (
            <>
              {authService.isRecruiter() && (
                <>
                  <li>
                    <Link to="/my-jobs" className="navbar-link">My Jobs</Link>
                  </li>
                  <li>
                    <Link to="/create-job" className="btn btn-primary btn-sm">Post Job</Link>
                  </li>
                </>
              )}

              {authService.isCandidate() && (
                <li>
                  <Link to="/my-applications" className="navbar-link">My Applications</Link>
                </li>
              )}

              <li>
                <Link to="/dashboard" className="navbar-link">
                  <FaUser /> {user?.email}
                </Link>
              </li>

              <li>
                <button onClick={handleLogout} className="btn btn-secondary btn-sm">
                  <FaSignOutAlt /> Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login" className="navbar-link">Login</Link>
              </li>
              <li>
                <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
