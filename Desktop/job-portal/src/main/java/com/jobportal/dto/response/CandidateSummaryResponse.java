package com.jobportal.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CandidateSummaryResponse {

    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String skills;
    private String resumeUrl;
}
