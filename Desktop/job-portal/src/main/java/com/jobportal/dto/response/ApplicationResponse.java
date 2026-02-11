package com.jobportal.dto.response;

import com.jobportal.entity.JobApplication.ApplicationStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationResponse {

    private Long id;
    private Long jobId;
    private String jobTitle;
    private String companyName;
    private CandidateSummaryResponse candidate;
    private ApplicationStatus status;
    private String coverLetter;
    private String rejectionReason;
    private LocalDateTime appliedAt;
    private LocalDateTime updatedAt;
}
