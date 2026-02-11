import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import jobService from '../services/jobService';

function CreateJob() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    salary: '',
    experienceLevel: '',
    jobType: '',
    industry: '',
    requirements: '',
    responsibilities: '',
    isActive: true
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchJob();
    }
  }, [id]);

  const fetchJob = async () => {
    try {
      const job = await jobService.getJobById(id);
      setFormData({
        title: job.title || '',
        description: job.description || '',
        location: job.location || '',
        salary: job.salary || '',
        experienceLevel: job.experienceLevel || '',
        jobType: job.jobType || '',
        industry: job.industry || '',
        requirements: job.requirements || '',
        responsibilities: job.responsibilities || '',
        isActive: job.isActive
      });
    } catch (error) {
      toast.error('Failed to fetch job details');
      navigate('/my-jobs');
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const jobData = {
        ...formData,
        salary: formData.salary ? parseFloat(formData.salary) : null
      };

      if (isEditMode) {
        await jobService.updateJob(id, jobData);
        toast.success('Job updated successfully!');
      } else {
        await jobService.createJob(jobData);
        toast.success('Job created successfully!');
      }
      navigate('/my-jobs');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">{isEditMode ? 'Edit Job' : 'Post New Job'}</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Job Title *</label>
              <input
                type="text"
                name="title"
                className="form-control"
                placeholder="e.g., Senior Java Developer"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  name="location"
                  className="form-control"
                  placeholder="e.g., San Francisco, Remote"
                  value={formData.location}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Salary (USD/year)</label>
                <input
                  type="number"
                  name="salary"
                  className="form-control"
                  placeholder="e.g., 120000"
                  value={formData.salary}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid grid-2">
              <div className="form-group">
                <label className="form-label">Job Type</label>
                <select name="jobType" className="form-control" value={formData.jobType} onChange={handleChange}>
                  <option value="">Select job type</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Experience Level</label>
                <select name="experienceLevel" className="form-control" value={formData.experienceLevel} onChange={handleChange}>
                  <option value="">Select experience level</option>
                  <option value="Entry">Entry Level</option>
                  <option value="Mid">Mid Level</option>
                  <option value="Senior">Senior Level</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Industry</label>
              <input
                type="text"
                name="industry"
                className="form-control"
                placeholder="e.g., Technology, Finance"
                value={formData.industry}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Job Description *</label>
              <textarea
                name="description"
                className="form-control"
                placeholder="Describe the job position..."
                value={formData.description}
                onChange={handleChange}
                required
                rows="5"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Requirements</label>
              <textarea
                name="requirements"
                className="form-control"
                placeholder="List the job requirements..."
                value={formData.requirements}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Responsibilities</label>
              <textarea
                name="responsibilities"
                className="form-control"
                placeholder="List the job responsibilities..."
                value={formData.responsibilities}
                onChange={handleChange}
                rows="4"
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <input
                  type="checkbox"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                  style={{ marginRight: '0.5rem' }}
                />
                Active (accepting applications)
              </label>
            </div>

            <div className="flex gap-2">
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Saving...' : (isEditMode ? 'Update Job' : 'Post Job')}
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate('/my-jobs')}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateJob;
