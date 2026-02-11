import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaBriefcase, FaUsers, FaClock, FaPlus } from 'react-icons/fa';
import jobService from '../services/jobService';
import applicationService from '../services/applicationService';

function RecruiterDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    pendingApplications: 0
  });
  const [recentApplications, setRecentApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [jobsData, applicationsData] = await Promise.all([
        jobService.getMyJobs(0, 100),
        applicationService.getAllApplicationsForRecruiter(0, 10)
      ]);

      const jobs = jobsData.content;
      const applications = applicationsData.content;

      setStats({
        totalJobs: jobs.length,
        activeJobs: jobs.filter(j => j.isActive).length,
        totalApplications: applications.length,
        pendingApplications: applications.filter(a => a.status === 'PENDING').length
      });

      setRecentApplications(applications.slice(0, 5));
    } catch (error) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Recruiter Dashboard</h1>
        <button className="btn btn-primary" onClick={() => navigate('/create-job')}>
          <FaPlus /> Post New Job
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Total Jobs Posted</div>
          <div className="stat-value">{stats.totalJobs}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Jobs</div>
          <div className="stat-value">{stats.activeJobs}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Applications</div>
          <div className="stat-value">{stats.totalApplications}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Pending Review</div>
          <div className="stat-value">{stats.pendingApplications}</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent Applications</h2>
          <button className="btn btn-sm btn-secondary" onClick={() => navigate('/my-jobs')}>
            View All
          </button>
        </div>
        <div className="card-body">
          {recentApplications.length === 0 ? (
            <p className="text-center text-gray">No applications yet</p>
          ) : (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Candidate</th>
                    <th>Job</th>
                    <th>Status</th>
                    <th>Applied On</th>
                  </tr>
                </thead>
                <tbody>
                  {recentApplications.map(app => (
                    <tr key={app.id}>
                      <td>{app.candidate?.fullName || app.candidate?.email}</td>
                      <td>{app.jobTitle}</td>
                      <td><span className="badge badge-warning">{app.status}</span></td>
                      <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecruiterDashboard;
