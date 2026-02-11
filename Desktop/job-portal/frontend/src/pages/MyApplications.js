import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaEye, FaTrash } from 'react-icons/fa';
import applicationService from '../services/applicationService';

function MyApplications() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const data = await applicationService.getMyApplications();
      setApplications(data.content);
    } catch (error) {
      toast.error('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (id) => {
    if (!window.confirm('Are you sure you want to withdraw this application?')) {
      return;
    }

    try {
      await applicationService.withdrawApplication(id);
      toast.success('Application withdrawn');
      fetchApplications();
    } catch (error) {
      toast.error('Failed to withdraw application');
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      PENDING: 'badge-warning',
      REVIEWING: 'badge-primary',
      SHORTLISTED: 'badge-success',
      INTERVIEW_SCHEDULED: 'badge-success',
      ACCEPTED: 'badge-success',
      REJECTED: 'badge-danger'
    };

    return <span className={`badge ${statusClasses[status] || 'badge-primary'}`}>{status}</span>;
  };

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">My Applications</h1>
      </div>

      {applications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📄</div>
          <h2 className="empty-state-title">No applications yet</h2>
          <p>Start applying for jobs to see your applications here</p>
          <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>
            Browse Jobs
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Status</th>
                <th>Applied On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(app => (
                <tr key={app.id}>
                  <td><strong>{app.jobTitle}</strong></td>
                  <td>{app.companyName}</td>
                  <td>{getStatusBadge(app.status)}</td>
                  <td>{new Date(app.appliedAt).toLocaleDateString()}</td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-sm btn-secondary" onClick={() => navigate(`/jobs/${app.jobId}`)}>
                        <FaEye />
                      </button>
                      {app.status === 'PENDING' && (
                        <button className="btn btn-sm btn-danger" onClick={() => handleWithdraw(app.id)}>
                          <FaTrash />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default MyApplications;
