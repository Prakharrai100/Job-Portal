package com.jobportal.service.impl;

import com.jobportal.dto.request.ApplicationRequest;
import com.jobportal.dto.request.UpdateApplicationStatusRequest;
import com.jobportal.dto.response.ApplicationResponse;
import com.jobportal.dto.response.CandidateSummaryResponse;
import com.jobportal.entity.Candidate;
import com.jobportal.entity.Job;
import com.jobportal.entity.JobApplication;
import com.jobportal.entity.User;
import com.jobportal.exception.BadRequestException;
import com.jobportal.exception.ResourceNotFoundException;
import com.jobportal.exception.UnauthorizedException;
import com.jobportal.repository.CandidateRepository;
import com.jobportal.repository.JobApplicationRepository;
import com.jobportal.repository.JobRepository;
import com.jobportal.repository.UserRepository;
import com.jobportal.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final CandidateRepository candidateRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public ApplicationResponse applyForJob(ApplicationRequest request, String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Candidate candidate = candidateRepository.findByUserId(user.getId())
                .orElseThrow(() -> new BadRequestException("Candidate profile not found"));

        Job job = jobRepository.findById(request.getJobId())
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", request.getJobId()));

        // Check if already applied
        if (applicationRepository.existsByJobIdAndCandidateId(job.getId(), candidate.getId())) {
            throw new BadRequestException("You have already applied for this job");
        }

        // Check if job is active
        if (!job.getIsActive()) {
            throw new BadRequestException("This job is no longer accepting applications");
        }

        JobApplication application = JobApplication.builder()
                .job(job)
                .candidate(candidate)
                .coverLetter(request.getCoverLetter())
                .build();

        application = applicationRepository.save(application);

        return mapToApplicationResponse(application);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ApplicationResponse> getMyApplications(String email, Pageable pageable) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Candidate candidate = candidateRepository.findByUserId(user.getId())
                .orElseThrow(() -> new BadRequestException("Candidate profile not found"));

        Page<JobApplication> applications = applicationRepository.findByCandidateId(candidate.getId(), pageable);
        return applications.map(this::mapToApplicationResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ApplicationResponse> getApplicationsForJob(Long jobId, String recruiterEmail, Pageable pageable) {
        User user = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Job job = jobRepository.findByIdWithRecruiter(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job", "id", jobId));

        // Verify recruiter owns this job
        if (!job.getRecruiter().getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You don't have permission to view these applications");
        }

        Page<JobApplication> applications = applicationRepository.findByJobId(jobId, pageable);
        return applications.map(this::mapToApplicationResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<ApplicationResponse> getAllApplicationsForRecruiter(String recruiterEmail, Pageable pageable) {
        User user = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Long recruiterId = user.getRecruiter().getId();

        Page<JobApplication> applications = applicationRepository.findByRecruiterId(recruiterId, pageable);
        return applications.map(this::mapToApplicationResponse);
    }

    @Override
    @Transactional
    public ApplicationResponse updateApplicationStatus(Long applicationId, UpdateApplicationStatusRequest request, String recruiterEmail) {
        JobApplication application = applicationRepository.findByIdWithDetails(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application", "id", applicationId));

        User user = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Verify recruiter owns the job
        if (!application.getJob().getRecruiter().getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You don't have permission to update this application");
        }

        application.setStatus(request.getStatus());
        if (request.getRejectionReason() != null) {
            application.setRejectionReason(request.getRejectionReason());
        }

        application = applicationRepository.save(application);

        return mapToApplicationResponse(application);
    }

    @Override
    @Transactional
    public void withdrawApplication(Long applicationId, String candidateEmail) {
        JobApplication application = applicationRepository.findByIdWithDetails(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application", "id", applicationId));

        User user = userRepository.findByEmail(candidateEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // Verify candidate owns this application
        if (!application.getCandidate().getUser().getId().equals(user.getId())) {
            throw new UnauthorizedException("You don't have permission to withdraw this application");
        }

        applicationRepository.delete(application);
    }

    private ApplicationResponse mapToApplicationResponse(JobApplication application) {
        return ApplicationResponse.builder()
                .id(application.getId())
                .jobId(application.getJob().getId())
                .jobTitle(application.getJob().getTitle())
                .companyName(application.getJob().getRecruiter().getCompanyName())
                .candidate(mapToCandidateSummary(application.getCandidate()))
                .status(application.getStatus())
                .coverLetter(application.getCoverLetter())
                .rejectionReason(application.getRejectionReason())
                .appliedAt(application.getAppliedAt())
                .updatedAt(application.getUpdatedAt())
                .build();
    }

    private CandidateSummaryResponse mapToCandidateSummary(Candidate candidate) {
        return CandidateSummaryResponse.builder()
                .id(candidate.getId())
                .fullName(candidate.getFullName())
                .email(candidate.getUser().getEmail())
                .phone(candidate.getPhone())
                .skills(candidate.getSkills())
                .resumeUrl(candidate.getResumeUrl())
                .build();
    }
}
