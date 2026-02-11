import api from './api';

class ApplicationService {
  // Candidate endpoints
  async applyForJob(applicationData) {
    const response = await api.post('/applications', applicationData);
    return response.data.data;
  }

  async getMyApplications(page = 0, size = 10) {
    const response = await api.get('/applications/my-applications', {
      params: { page, size }
    });
    return response.data.data;
  }

  async withdrawApplication(id) {
    const response = await api.delete(`/applications/${id}`);
    return response.data;
  }

  // Recruiter endpoints
  async getApplicationsForJob(jobId, page = 0, size = 10) {
    const response = await api.get(`/applications/job/${jobId}`, {
      params: { page, size }
    });
    return response.data.data;
  }

  async getAllApplicationsForRecruiter(page = 0, size = 10) {
    const response = await api.get('/applications/recruiter/all', {
      params: { page, size }
    });
    return response.data.data;
  }

  async updateApplicationStatus(id, statusData) {
    const response = await api.patch(`/applications/${id}/status`, statusData);
    return response.data.data;
  }
}

export default new ApplicationService();
