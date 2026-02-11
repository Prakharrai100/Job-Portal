import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaMapMarkerAlt, FaDollarSign, FaBriefcase, FaBuilding, FaClock } from 'react-icons/fa';
import jobService from '../services/jobService';
import applicationService from '../services/applicationService';
import authService from '../services/authService';

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchJobDetails();
  }, [id]);

  const fetchJobDetails = async () => {
    try {
      const data = await jobService.getJobById(id);
      setJob(data);
    } catch (error) {
      toast.error('Failed to fetch job details');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!authService.isAuthenticated()) {
      toast.info('Please login to apply for jobs');
      navigate('/login');
      return;
    }

    if (!authService.isCandidate()) {
      toast.error('Only candidates can apply for jobs');
      return;
    }

    setShowApplicationModal(true);
  };

  const submitApplication = async () => {
    setApplying(true);
    try {
      await applicationService.applyForJob({
        jobId: parseInt(id),
        coverLetter: coverLetter
      });
      toast.success('Application submitted successfully!');
      setShowApplicationModal(false);
      setCoverLetter('');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  const formatSalary = (salary) => {
    if (!salary) return 'Competitive';
    return `$${salary.toLocaleString()}/year`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!job) {
    return null;
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="card">
        <div className="card-header">
          <div>
            <h1 className="card-title">{job.title}</h1>
            <p className="job-company">
              <FaBuilding /> {job.recruiter.companyName}
            </p>
          </div>
          <div>
            {job.isActive ? (
              <span className="badge badge-success">Active</span>
            ) : (
              <span className="badge badge-danger">Closed</span>
            )}
          </div>
        </div>

        <div className="card-body">
          <div className="job-details mb-3">
            {job.location && (
              <span className="job-detail">
                <FaMapMarkerAlt /> {job.location}
              </span>
            )}
            {job.salary && (
              <span className="job-detail">
                <FaDollarSign /> {formatSalary(job.salary)}
              </span>
            )}
            {job.jobType && (
              <span className="job-detail">
                <FaBriefcase /> {job.jobType}
              </span>
            )}
            {job.experienceLevel && (
              <span className="job-detail">
                📊 {job.experienceLevel}
              </span>
            )}
          </div>

          <div className="mb-3">
            <span className="text-gray">
              <FaClock /> Posted on {formatDate(job.createdAt)}
            </span>
          </div>

          {authService.isCandidate() && job.isActive && (
            <button onClick={handleApply} className="btn btn-primary btn-block mb-3">
              Apply for this Job
            </button>
          )}

          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Job Description</h3>
            <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>{job.description}</p>
          </div>

          {job.requirements && (
            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Requirements</h3>
              <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>{job.requirements}</p>
            </div>
          )}

          {job.responsibilities && (
            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ marginBottom: '1rem' }}>Responsibilities</h3>
              <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.8' }}>{job.responsibilities}</p>
            </div>
          )}

          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>About {job.recruiter.companyName}</h3>
            <p>{job.recruiter.companyDescription || 'No description available'}</p>
            {job.recruiter.website && (
              <a href={job.recruiter.website} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm mt-2">
                Visit Company Website
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {showApplicationModal && (
        <div className="modal-overlay" onClick={() => setShowApplicationModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">Apply for {job.title}</h2>
              <button className="modal-close" onClick={() => setShowApplicationModal(false)}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Cover Letter (Optional)</label>
                <textarea
                  className="form-control"
                  rows="6"
                  placeholder="Tell the employer why you're a great fit..."
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowApplicationModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={submitApplication} disabled={applying}>
                {applying ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default JobDetails;
