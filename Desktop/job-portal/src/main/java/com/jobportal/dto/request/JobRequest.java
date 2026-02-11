package com.jobportal.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JobRequest {

    @NotBlank(message = "Job title is required")
    @Size(max = 200, message = "Title must not exceed 200 characters")
    private String title;

    @NotBlank(message = "Job description is required")
    private String description;

    @Size(max = 100, message = "Location must not exceed 100 characters")
    private String location;

    @PositiveOrZero(message = "Salary must be positive or zero")
    private BigDecimal salary;

    private String experienceLevel;

    private String jobType;

    private String industry;

    private String requirements;

    private String responsibilities;

    private Boolean isActive;
}
