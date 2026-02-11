import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaBriefcase, FaSearch } from 'react-icons/fa';

function CandidateDashboard() {
  const navigate = useNavigate();

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Candidate Dashboard</h1>
      </div>

      <div className="stats-grid">
        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/my-applications')}>
          <div className="stat-label">My Applications</div>
          <div className="stat-value"><FaBriefcase /></div>
        </div>
        <div className="stat-card" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <div className="stat-label">Browse Jobs</div>
          <div className="stat-value"><FaSearch /></div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Quick Actions</h2>
        </div>
        <div className="card-body">
          <div className="grid grid-2 gap-2">
            <button className="btn btn-primary" onClick={() => navigate('/')}>
              <FaSearch /> Browse All Jobs
            </button>
            <button className="btn btn-secondary" onClick={() => navigate('/my-applications')}>
              <FaBriefcase /> View My Applications
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CandidateDashboard;
