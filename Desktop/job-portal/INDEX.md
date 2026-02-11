# Job Portal Backend - Complete File Index

## 📁 Project Structure Overview

This document provides a complete index of all files in the Job Portal Backend project, organized by their purpose and location.

---

## 🚀 Quick Start Documents (Read These First!)

### 1. **QUICKSTART.md** 
   - **Purpose**: Get the project running in 5 minutes
   - **Contains**: Step-by-step setup guide with commands
   - **Read if**: You want to run the project immediately

### 2. **README.md**
   - **Purpose**: Complete project documentation
   - **Contains**: Features, setup, API overview, best practices
   - **Read if**: You want comprehensive understanding

### 3. **API_DOCUMENTATION.md**
   - **Purpose**: Complete API reference with examples
   - **Contains**: All endpoints with request/response samples
   - **Read if**: You need to test or integrate with the API

### 4. **PROJECT_SUMMARY.md**
   - **Purpose**: Architecture and design decisions
   - **Contains**: Patterns used, interview preparation, learning outcomes
   - **Read if**: You want to understand the architecture

### 5. **ARCHITECTURE.md**
   - **Purpose**: Visual architecture diagrams
   - **Contains**: Request flow, security flow, component interactions
   - **Read if**: You want to see how everything connects

### 6. **DEPLOYMENT_CHECKLIST.md**
   - **Purpose**: Production deployment guide
   - **Contains**: Complete checklist for testing and deployment
   - **Read if**: You're deploying to production or testing thoroughly

---

## 📦 Configuration Files

### 1. **pom.xml** (Root Directory)
   - Maven build configuration
   - All dependencies (Spring Boot, Security, JPA, PostgreSQL, JWT)
   - Build plugins and Java version (17)
   - **Key Dependencies**:
     - spring-boot-starter-web
     - spring-boot-starter-security
     - spring-boot-starter-data-jpa
     - postgresql driver
     - jjwt (JWT library)
     - lombok

### 2. **application.yml** (src/main/resources/)
   - Application configuration
   - Database connection settings
   - JWT secret and expiration
   - Logging configuration
   - **Important**: Update database credentials here

### 3. **.gitignore** (Root Directory)
   - Specifies which files Git should ignore
   - Excludes: target/, .idea/, *.log, sensitive files

---

## 🗄️ Entity Layer (src/main/java/com/jobportal/entity/)

Database models with JPA annotations:

### 1. **User.java**
   - Core user entity for authentication
   - Fields: id, email, password, enabled, roles
   - Relationships: Many-to-Many with Role, One-to-One with Recruiter/Candidate
   - Audit fields: createdAt, updatedAt

### 2. **Role.java**
   - User roles (ADMIN, RECRUITER, CANDIDATE)
   - Enum: RoleName with role constants
   - Relationship: Many-to-Many with User

### 3. **Recruiter.java**
   - Recruiter-specific profile
   - Fields: companyName, companyDescription, website
   - Relationships: One-to-One with User, One-to-Many with Job

### 4. **Candidate.java**
   - Candidate-specific profile
   - Fields: fullName, resumeUrl, phone, skills, bio
   - Relationships: One-to-One with User, One-to-Many with JobApplication

### 5. **Job.java**
   - Job posting entity
   - Fields: title, description, location, salary, experienceLevel, jobType
   - Relationships: Many-to-One with Recruiter, One-to-Many with JobApplication
   - Indexes: On title, location, createdAt for performance

### 6. **JobApplication.java**
   - Job application entity
   - Fields: status, coverLetter, rejectionReason
   - Relationships: Many-to-One with Job and Candidate
   - Enum: ApplicationStatus (PENDING, REVIEWING, SHORTLISTED, etc.)
   - Unique constraint: One application per candidate per job

---

## 📝 DTO Layer (src/main/java/com/jobportal/dto/)

Data Transfer Objects for API requests and responses:

### Request DTOs (dto/request/)

1. **RegisterRequest.java**
   - User registration data
   - Validation: email format, password length, required role
   - Contains role-specific fields (companyName for recruiter, fullName for candidate)

2. **LoginRequest.java**
   - Login credentials
   - Validation: email and password required

3. **JobRequest.java**
   - Job creation/update data
   - Validation: title required, salary positive, length limits

4. **ApplicationRequest.java**
   - Job application data
   - Fields: jobId (required), coverLetter (optional)

5. **UpdateApplicationStatusRequest.java**
   - Application status update
   - Fields: status (required), rejectionReason (optional)

### Response DTOs (dto/response/)

1. **AuthResponse.java**
   - Authentication response with JWT token
   - Fields: token, userId, email, roles

2. **JobResponse.java**
   - Job details for API response
   - Includes: job info, recruiter summary, total applications

3. **ApplicationResponse.java**
   - Application details
   - Includes: job info, candidate summary, status, timestamps

4. **UserResponse.java**
   - User details (admin use)
   - Includes: user info, roles, recruiter/candidate profile

5. **RecruiterSummaryResponse.java**
   - Compact recruiter info for job listings

6. **CandidateSummaryResponse.java**
   - Compact candidate info for applications

7. **ApiResponse.java**
   - Generic wrapper for all API responses
   - Fields: success, message, data, timestamp
   - Static methods: success(), error()

---

## 🗃️ Repository Layer (src/main/java/com/jobportal/repository/)

Spring Data JPA repositories with custom queries:

1. **UserRepository.java**
   - findByEmail(), existsByEmail()
   - findByEmailWithRoles() - Prevents N+1 with fetch join

2. **RoleRepository.java**
   - findByName()

3. **RecruiterRepository.java**
   - findByUserId()
   - findByUserIdWithUser() - Fetch join for optimization

4. **CandidateRepository.java**
   - findByUserId()
   - findByUserIdWithUser() - Fetch join for optimization

5. **JobRepository.java**
   - findByIdWithRecruiter() - Prevents N+1
   - findAllWithRecruiter() - Paginated with fetch join
   - findActiveJobsWithRecruiter()
   - findByRecruiterId()
   - searchActiveJobs() - Search by keyword in title/location

6. **JobApplicationRepository.java**
   - existsByJobIdAndCandidateId() - Check duplicate application
   - findByIdWithDetails() - Fetch job and candidate
   - findByCandidateId() - Candidate's applications
   - findByJobId() - Applications for a job
   - findByRecruiterId() - All applications for recruiter's jobs
   - countByJobId() - Count applications

---

## 💼 Service Layer (src/main/java/com/jobportal/service/)

### Interfaces (service/)

1. **AuthService.java**
   - register(), login()

2. **JobService.java**
   - createJob(), updateJob(), deleteJob()
   - getJobById(), getAllJobs(), getActiveJobs()
   - getJobsByRecruiter(), searchJobs()

3. **ApplicationService.java**
   - applyForJob(), getMyApplications()
   - getApplicationsForJob(), getAllApplicationsForRecruiter()
   - updateApplicationStatus(), withdrawApplication()

4. **UserService.java**
   - getAllUsers(), getUserById()
   - toggleUserStatus(), deleteUser()

### Implementations (service/impl/)

1. **AuthServiceImpl.java**
   - **register()**: Create user, assign role, create profile, generate JWT
   - **login()**: Authenticate, generate JWT
   - Uses: PasswordEncoder, AuthenticationManager, JwtTokenProvider

2. **JobServiceImpl.java**
   - **createJob()**: Verify recruiter, create job
   - **updateJob()**: Verify ownership, update fields
   - **deleteJob()**: Verify ownership, delete
   - **Search/Filter**: With pagination and sorting
   - Entity to DTO mapping

3. **ApplicationServiceImpl.java**
   - **applyForJob()**: Validate job active, check duplicate, create application
   - **updateStatus()**: Verify recruiter owns job, update status
   - **Authorization**: Verify ownership for all operations
   - Entity to DTO mapping

4. **UserServiceImpl.java**
   - Admin operations for user management
   - Entity to DTO mapping with profile data

---

## 🔐 Security Layer (src/main/java/com/jobportal/security/)

1. **JwtTokenProvider.java**
   - generateToken() - Create JWT from Authentication
   - generateTokenFromEmail() - Create JWT from email
   - validateToken() - Verify signature and expiration
   - getEmailFromToken() - Extract subject
   - Uses: JJWT library, HMAC-SHA256 signing

2. **JwtAuthenticationFilter.java**
   - OncePerRequestFilter implementation
   - Intercepts all requests
   - Extracts JWT from Authorization header
   - Validates token and sets SecurityContext
   - Pattern: Bearer <token>

3. **CustomUserDetailsService.java**
   - UserDetailsService implementation
   - loadUserByUsername() - Load user with roles
   - loadUserById() - Load user by ID
   - Converts entity to Spring Security UserDetails

---

## ⚙️ Configuration (src/main/java/com/jobportal/config/)

1. **SecurityConfig.java**
   - SecurityFilterChain configuration
   - Route authorization rules
   - JWT filter registration
   - Authentication provider setup
   - Password encoder bean
   - CSRF disabled (stateless API)
   - Session management: STATELESS

2. **JwtConfig.java**
   - @ConfigurationProperties for JWT settings
   - Reads properties from application.yml (prefix = "jwt")
   - Properties: secret, expiration, refreshExpiration
   - Used by JwtTokenProvider
   - Better than @Value for grouped properties

3. **DataInitializer.java**
   - CommandLineRunner implementation
   - Seeds database with roles on startup
   - Creates: ROLE_ADMIN, ROLE_RECRUITER, ROLE_CANDIDATE
   - Runs only if roles table is empty

---

## 🎮 Controller Layer (src/main/java/com/jobportal/controller/)

REST API endpoints:

1. **AuthController.java**
   - POST /api/auth/register - User registration (public)
   - POST /api/auth/login - User login (public)
   - Returns: ApiResponse<AuthResponse> with JWT token

2. **JobController.java**
   - POST /api/jobs - Create job (@PreAuthorize RECRUITER)
   - PUT /api/jobs/{id} - Update job (@PreAuthorize RECRUITER)
   - DELETE /api/jobs/{id} - Delete job (@PreAuthorize RECRUITER)
   - GET /api/jobs - List all jobs (public, paginated)
   - GET /api/jobs/{id} - Get job by ID (public)
   - GET /api/jobs/search - Search jobs (public, paginated)
   - GET /api/jobs/my-jobs - Recruiter's jobs (@PreAuthorize RECRUITER)

3. **ApplicationController.java**
   - POST /api/applications - Apply for job (@PreAuthorize CANDIDATE)
   - GET /api/applications/my-applications - My applications (@PreAuthorize CANDIDATE)
   - GET /api/applications/job/{jobId} - Job applications (@PreAuthorize RECRUITER)
   - GET /api/applications/recruiter/all - All applications (@PreAuthorize RECRUITER)
   - PATCH /api/applications/{id}/status - Update status (@PreAuthorize RECRUITER)
   - DELETE /api/applications/{id} - Withdraw (@PreAuthorize CANDIDATE)

4. **AdminController.java**
   - GET /api/admin/users - List users (@PreAuthorize ADMIN)
   - GET /api/admin/users/{id} - User details (@PreAuthorize ADMIN)
   - PATCH /api/admin/users/{id}/toggle-status - Enable/disable (@PreAuthorize ADMIN)
   - DELETE /api/admin/users/{id} - Delete user (@PreAuthorize ADMIN)

---

## ⚠️ Exception Handling (src/main/java/com/jobportal/exception/)

1. **GlobalExceptionHandler.java**
   - @RestControllerAdvice for centralized exception handling
   - Handles:
     - ResourceNotFoundException → 404
     - BadRequestException → 400
     - UnauthorizedException → 401
     - AccessDeniedException → 403
     - BadCredentialsException → 401
     - MethodArgumentNotValidException → 400 (validation errors)
     - Exception → 500 (catch-all)

2. **ResourceNotFoundException.java**
   - Thrown when entity not found
   - Usage: Job, User, Application not found

3. **BadRequestException.java**
   - Thrown for invalid requests
   - Usage: Duplicate application, invalid data, business rule violations

4. **UnauthorizedException.java**
   - Thrown when user lacks permission
   - Usage: Accessing others' resources

---

## 🏁 Main Application

**JobPortalApplication.java** (src/main/java/com/jobportal/)
- @SpringBootApplication entry point
- @EnableJpaAuditing for automatic timestamps
- main() method to run application

---

## 📊 File Count Summary

```
Total Files: 46+

Configuration:       3 files (pom.xml, application.yml, .gitignore)
Documentation:       6 files (README, API docs, etc.)
Entities:           6 files (User, Role, Recruiter, Candidate, Job, JobApplication)
DTOs:              12 files (7 response, 5 request)
Repositories:       6 files (one per entity)
Services:           8 files (4 interfaces + 4 implementations)
Controllers:        4 files (Auth, Job, Application, Admin)
Security:           3 files (TokenProvider, Filter, UserDetailsService)
Config:             3 files (Security, JwtConfig, DataInitializer)
Exceptions:         4 files (3 custom + GlobalHandler)
Main Application:   1 file
```

---

## 🎯 File Dependencies

```
JobPortalApplication
    ↓
SecurityConfig
    → JwtAuthenticationFilter
        → JwtTokenProvider
        → CustomUserDetailsService
            → UserRepository
    
Controllers
    → Services
        → Repositories
            → Entities

GlobalExceptionHandler
    ← All Controllers (catches exceptions)

DataInitializer
    → RoleRepository
```

---

## 🔍 How to Navigate This Project

### To Understand Authentication:
1. Read: SecurityConfig.java
2. Read: JwtTokenProvider.java
3. Read: JwtAuthenticationFilter.java
4. Read: CustomUserDetailsService.java
5. Read: AuthController.java & AuthServiceImpl.java

### To Understand Job Management:
1. Read: Job.java (entity)
2. Read: JobRepository.java (queries)
3. Read: JobServiceImpl.java (business logic)
4. Read: JobController.java (API endpoints)

### To Understand Authorization:
1. Read: SecurityConfig.java (route rules)
2. Look for: @PreAuthorize annotations in controllers
3. Read: Service implementations (ownership checks)

### To Understand Data Flow:
1. Start at: Controller (HTTP request)
2. Follow to: Service (business logic)
3. Then to: Repository (database)
4. Back through: Entity → DTO → Response

---

## 🚀 Recommended Reading Order for Learning

1. **First**: README.md (overview)
2. **Second**: QUICKSTART.md (get it running)
3. **Third**: Entity classes (understand data model)
4. **Fourth**: Repository classes (understand queries)
5. **Fifth**: Service implementations (understand business logic)
6. **Sixth**: Controller classes (understand API endpoints)
7. **Seventh**: Security classes (understand authentication)
8. **Eighth**: API_DOCUMENTATION.md (test the API)
9. **Ninth**: ARCHITECTURE.md (see the big picture)
10. **Tenth**: PROJECT_SUMMARY.md (interview prep)

---

## 💡 Key Files for Interviews

If you can explain these files confidently, you'll ace the interview:

1. **SecurityConfig.java** - Shows you understand Spring Security
2. **JwtAuthenticationFilter.java** - Shows you understand filters
3. **JobServiceImpl.java** - Shows you understand business logic
4. **JobRepository.java** - Shows you understand query optimization
5. **GlobalExceptionHandler.java** - Shows you understand error handling

---

## 📚 Learning Resources Within Files

Look for comments explaining:
- Why certain patterns are used
- How to prevent common issues (N+1 queries)
- Security best practices
- Transaction management
- DTO usage rationale

---

**This index should help you navigate the entire codebase efficiently!**

Built with ❤️ for aspiring Java Backend Engineers
