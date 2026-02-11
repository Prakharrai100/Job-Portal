package com.jobportal.service;

import com.jobportal.dto.request.ApplicationRequest;
import com.jobportal.dto.request.UpdateApplicationStatusRequest;
import com.jobportal.dto.response.ApplicationResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ApplicationService {
    
    ApplicationResponse applyForJob(ApplicationRequest request, String email);
    
    Page<ApplicationResponse> getMyApplications(String email, Pageable pageable);
    
    Page<ApplicationResponse> getApplicationsForJob(Long jobId, String recruiterEmail, Pageable pageable);
    
    Page<ApplicationResponse> getAllApplicationsForRecruiter(String recruiterEmail, Pageable pageable);
    
    ApplicationResponse updateApplicationStatus(Long applicationId, UpdateApplicationStatusRequest request, String recruiterEmail);
    
    void withdrawApplication(Long applicationId, String candidateEmail);
}
