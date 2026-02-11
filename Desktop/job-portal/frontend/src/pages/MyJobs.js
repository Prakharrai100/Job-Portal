import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash, FaEye, FaPlus } from 'react-icons/fa';
import jobService from '../services/jobService';

function MyJobs() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const fetchMyJobs = async () => {
    try {
      const data = await jobService.getMyJobs();
      setJobs(data.content);
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) {
      return;
    }

    try {
      await jobService.deleteJob(id);
      toast.success('Job deleted successfully');
      fetchMyJobs();
    } catch (error) {
      toast.error('Failed to delete job');
    }
  };

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  return (
    <div className="container dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">My Job Postings</h1>
        <button className="btn btn-primary" onClick={() => navigate('/create-job')}>
          <FaPlus /> Post New Job
        </button>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💼</div>
          <h2 className="empty-state-title">No jobs posted yet</h2>
          <p>Start by posting your first job opening</p>
          <button className="btn btn-primary mt-3" onClick={() => navigate('/create-job')}>
            Post a Job
          </button>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Job Title</th>
                <th>Location</th>
                <th>Status</th>
                <th>Applications</th>
                <th>Posted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(job => (
                <tr key={job.id}>
                  <td><strong>{job.title}</strong></td>
                  <td>{job.location || 'Remote'}</td>
                  <td>
                    {job.isActive ? (
                      <span className="badge badge-success">Active</span>
                    ) : (
                      <span className="badge badge-danger">Closed</span>
                    )}
                  </td>
                  <td>{job.totalApplications || 0}</td>
                  <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="flex gap-1">
                      <button className="btn btn-sm btn-secondary" onClick={() => navigate(`/jobs/${job.id}`)}>
                        <FaEye />
                      </button>
                      <button className="btn btn-sm btn-primary" onClick={() => navigate(`/edit-job/${job.id}`)}>
                        <FaEdit />
                      </button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(job.id)}>
                        <FaTrash />
                      </button>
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

export default MyJobs;
