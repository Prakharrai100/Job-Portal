package com.jobportal.service.impl;

import com.jobportal.dto.request.JobRequest;
import com.jobportal.dto.response.JobResponse;
import com.jobportal.dto.response.RecruiterSummaryResponse;
import com.jobportal.entity.Job;
import com.jobportal.entity.Recruiter;
import com.jobportal.entity.User;
import com.jobportal.exception.BadRequestException;
import com.jobportal.exception.ResourceNotFoundException;
import com.jobportal.exception.UnauthorizedException;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.RecruiterRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.service.JobService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepository;
    private final RecruiterRepository recruiterRepository;
    private final UserRepository userRepository;
    private final JobApplicationRepository applicationRepository;

    @Override
    @Transactional
    public JobResponse createJob(JobRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Recruiter recruiter = recruiterRepository.findByUserId(user.getId())
                .orElseThrow(() -> new BadRequestException("Recruiter profile not found"));

        Job job = Job.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .location(request.getLocation())
                .salary(request.getSalary())
                .experienceLevel(request.getExperienceLevel())
                .jobType(request.getJobType())
                .industry(request.getIndustry())
                .requirements(request.getRequirements())
                .responsibilities(request.getResponsibilities())
                .isActive(request.getIsActive() != null ? request.getIsActive() : true)
                .recruiter(recruiter)
                .build();

        job = jobRepository.save(job);

        return mapToJobResponse(job);
    }

    @Override
    @Transactional
    public JobResponse updateJob(Long jobId, JobRequest request, String email) {
        Job job = jobRepository.findByIdWithRecruiter(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", jobId));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Check if user owns this job
        if (!job.getRecruiter().getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You don't have permission to update this job");
        }

        // Update fields
        if (request.getTitle() != null) job.setTitle(request.getTitle());
        if (request.getDescription() != null) job.setDescription(request.getDescription());
        if (request.getLocation() != null) job.setLocation(request.getLocation());
        if (request.getSalary() != null) job.setSalary(request.getSalary());
        if (request.getExperienceLevel() != null) job.setExperienceLevel(request.getExperienceLevel());
        if (request.getJobType() != null) job.setJobType(request.getJobType());
        if (request.getIndustry() != null) job.setIndustry(request.getIndustry());
        if (request.getRequirements() != null) job.setRequirements(request.getRequirements());
        if (request.getResponsibilities() != null) job.setResponsibilities(request.getResponsibilities());
        if (request.getIsActive() != null) job.setIsActive(request.getIsActive());

        job = jobRepository.save(job);

        return mapToJobResponse(job);
    }

    @Override
    @Transactional
    public void deleteJob(Long jobId, String email) {
        Job job = jobRepository.findByIdWithRecruiter(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", jobId));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!job.getRecruiter().getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You don't have permission to delete this job");
        }

        jobRepository.delete(job);
    }

    @Override
    @Transactional(readOnly = true)
    public JobResponse getJobById(Long jobId) {
        Job job = jobRepository.findByIdWithRecruiter(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", jobId));

        return mapToJobResponse(job);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<JobResponse> getAllJobs(Pageable pageable) {
        Page<Job> jobs = jobRepository.findAllWithRecruiter(pageable);
        return jobs.map(this::mapToJobResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<JobResponse> getActiveJobs(Pageable pageable) {
        Page<Job> jobs = jobRepository.findActiveJobsWithRecruiter(pageable);
        return jobs.map(this::mapToJobResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<JobResponse> getJobsByRecruiter(String email, Pageable pageable) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Recruiter recruiter = recruiterRepository.findByUserId(user.getId())
                .orElseThrow(() -> new BadRequestException("Recruiter profile not found"));

        Page<Job> jobs = jobRepository.findByRecruiterId(recruiter.getId(), pageable);
        return jobs.map(this::mapToJobResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<JobResponse> searchJobs(String keyword, Pageable pageable) {
        Page<Job> jobs = jobRepository.searchActiveJobs(keyword, pageable);
        return jobs.map(this::mapToJobResponse);
    }

    private JobResponse mapToJobResponse(Job job) {
        Long applicationCount = applicationRepository.countByJobId(job.getId());

        return JobResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .description(job.getDescription())
                .location(job.getLocation())
                .salary(job.getSalary())
                .experienceLevel(job.getExperienceLevel())
                .jobType(job.getJobType())
                .industry(job.getIndustry())
                .requirements(job.getRequirements())
                .responsibilities(job.getResponsibilities())
                .isActive(job.getIsActive())
                .recruiter(mapToRecruiterSummary(job.getRecruiter()))
                .createdAt(job.getCreatedAt())
                .updatedAt(job.getUpdatedAt())
                .totalApplications(applicationCount.intValue())
                .build();
    }

    private RecruiterSummaryResponse mapToRecruiterSummary(Recruiter recruiter) {
        return RecruiterSummaryResponse.builder()
                .id(recruiter.getId())
                .companyName(recruiter.getCompanyName())
                .companyDescription(recruiter.getCompanyDescription())
                .website(recruiter.getWebsite())
                .build();
    }
}
