import api from './api';

class JobService {
  // Public endpoints
  async getAllJobs(page = 0, size = 10, sortBy = 'createdAt', sortDir = 'DESC') {
    const response = await api.get('/jobs', {
      params: { page, size, sortBy, sortDir }
    });
    return response.data.data;
  }

  async getJobById(id) {
    const response = await api.get(`/jobs/${id}`);
    return response.data.data;
  }

  async searchJobs(keyword, page = 0, size = 10) {
    const response = await api.get('/jobs/search', {
      params: { keyword, page, size }
    });
    return response.data.data;
  }

  // Recruiter endpoints
  async createJob(jobData) {
    const response = await api.post('/jobs', jobData);
    return response.data.data;
  }

  async updateJob(id, jobData) {
    const response = await api.put(`/jobs/${id}`, jobData);
    return response.data.data;
  }

  async deleteJob(id) {
    const response = await api.delete(`/jobs/${id}`);
    return response.data;
  }

  async getMyJobs(page = 0, size = 10) {
    const response = await api.get('/jobs/my-jobs', {
      params: { page, size }
    });
    return response.data.data;
  }
}

export default new JobService();
