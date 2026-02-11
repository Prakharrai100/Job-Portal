package com.jobportal.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JobResponse {

    private Long id;
    private String title;
    private String description;
    private String location;
    private BigDecimal salary;
    private String experienceLevel;
    private String jobType;
    private String industry;
    private String requirements;
    private String responsibilities;
    private Boolean isActive;
    private RecruiterSummaryResponse recruiter;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private Integer totalApplications;
}
