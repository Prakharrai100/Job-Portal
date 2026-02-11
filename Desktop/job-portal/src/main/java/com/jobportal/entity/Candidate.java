package com.jobportal.entity;

import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "candidates")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Candidate {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 100)
    private String fullName;

    @Column(length = 500)
    private String resumeUrl;

    @Column(length = 20)
    private String phone;

    @Column(length = 1000)
    private String skills;

    @Column(columnDefinition = "TEXT")
    private String bio;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @OneToMany(mappedBy = "candidate", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<JobApplication> applications = new ArrayList<>();

    // Helper methods
    public void addApplication(JobApplication application) {
        applications.add(application);
        application.setCandidate(this);
    }

    public void removeApplication(JobApplication application) {
        applications.remove(application);
        application.setCandidate(null);
    }
}
