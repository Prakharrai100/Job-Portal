package com.jobportal.service;

import com.jobportal.dto.request.JobRequest;
import com.jobportal.dto.response.JobResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface JobService {
    
    JobResponse createJob(JobRequest request, String email);
    
    JobResponse updateJob(Long jobId, JobRequest request, String email);
    
    void deleteJob(Long jobId, String email);
    
    JobResponse getJobById(Long jobId);
    
    Page<JobResponse> getAllJobs(Pageable pageable);
    
    Page<JobResponse> getActiveJobs(Pageable pageable);
    
    Page<JobResponse> getJobsByRecruiter(String email, Pageable pageable);
    
    Page<JobResponse> searchJobs(String keyword, Pageable pageable);
}
