import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaSearch, FaMapMarkerAlt, FaDollarSign, FaBriefcase, FaClock } from 'react-icons/fa';
import jobService from '../services/jobService';

function Home() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    fetchJobs();
  }, [currentPage]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const data = await jobService.getAllJobs(currentPage, 10);
      setJobs(data.content);
      setTotalPages(data.totalPages);
    } catch (error) {
      toast.error('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchKeyword.trim()) {
      fetchJobs();
      return;
    }

    setLoading(true);
    try {
      const data = await jobService.searchJobs(searchKeyword, currentPage, 10);
      setJobs(data.content);
      setTotalPages(data.totalPages);
    } catch (error) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const formatSalary = (salary) => {
    if (!salary) return 'Competitive';
    return `$${salary.toLocaleString()}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div>
      {/* Hero Section */}
      <div className="jobs-header">
        <div className="container">
          <h1>Find Your Dream Job</h1>
          <p className="text-gray" style={{ fontSize: '1.125rem' }}>
            Discover thousands of job opportunities with all the information you need
          </p>

          <form onSubmit={handleSearch} className="search-container mt-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search by job title or location..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              <FaSearch /> Search
            </button>
          </form>
        </div>
      </div>

      {/* Job Listings */}
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <FaBriefcase />
            </div>
            <h2 className="empty-state-title">No jobs found</h2>
            <p>Try adjusting your search criteria</p>
          </div>
        ) : (
          <>
            {jobs.map((job) => (
              <div
                key={job.id}
                className="job-card"
                onClick={() => navigate(`/jobs/${job.id}`)}
              >
                <div className="job-header">
                  <div>
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-company">
                      <FaBriefcase /> {job.recruiter.companyName}
                    </p>
                  </div>
                  {job.isActive && (
                    <span className="badge badge-success">Active</span>
                  )}
                </div>

                <div className="job-details">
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

                <p className="job-description">
                  {job.description.length > 200
                    ? `${job.description.substring(0, 200)}...`
                    : job.description}
                </p>

                <div className="job-footer">
                  <div className="job-tags">
                    {job.industry && (
                      <span className="tag tag-primary">{job.industry}</span>
                    )}
                    <span className="tag">
                      <FaClock /> {formatDate(job.createdAt)}
                    </span>
                  </div>
                  <button className="btn btn-primary btn-sm" onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/jobs/${job.id}`);
                  }}>
                    View Details
                  </button>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 0}
                >
                  Previous
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={currentPage === index ? 'active' : ''}
                  >
                    {index + 1}
                  </button>
                ))}

                <button
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages - 1}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Home;
