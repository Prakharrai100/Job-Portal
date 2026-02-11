# Job Portal Backend - Project Summary

## Overview
This is a production-ready Job Portal REST API built with Spring Boot 3.2, implementing industry best practices for enterprise Java applications.

## Key Features

### 1. Authentication & Security
- **JWT-based Authentication**: Stateless authentication using JSON Web Tokens
- **Role-based Authorization**: Three roles - ADMIN, RECRUITER, CANDIDATE
- **Spring Security 6**: Latest security features with SecurityFilterChain
- **Password Encryption**: BCrypt hashing algorithm
- **Custom UserDetailsService**: Loads user-specific data

### 2. Architecture Patterns
- **Three-tier Architecture**: Controller → Service → Repository
- **DTO Pattern**: Request and Response DTOs to avoid entity exposure
- **Builder Pattern**: For object construction
- **Repository Pattern**: Spring Data JPA repositories
- **Service Layer**: Business logic isolation

### 3. Data Management
- **JPA/Hibernate**: Object-relational mapping
- **PostgreSQL**: Production-grade relational database
- **Entity Relationships**: 
  - Many-to-Many (User ↔ Role)
  - One-to-One (User ↔ Recruiter/Candidate)
  - One-to-Many (Recruiter ↔ Job, Job ↔ Application)
- **Cascade Operations**: Proper cascade types for data integrity
- **Fetch Strategies**: Lazy loading with strategic eager fetching

### 4. Performance Optimization
- **N+1 Query Prevention**: Custom JPQL queries with fetch joins
- **Pagination**: All list endpoints support pagination
- **Sorting**: Configurable sort fields and directions
- **Database Indexes**: On frequently queried columns
- **Connection Pooling**: Spring Boot's default HikariCP

### 5. Error Handling
- **Global Exception Handler**: @ControllerAdvice for centralized error handling
- **Custom Exceptions**: ResourceNotFoundException, BadRequestException, UnauthorizedException
- **Validation**: Jakarta Bean Validation annotations
- **Meaningful Error Messages**: Clear error responses with timestamps

## Technical Highlights

### Security Implementation
```java
// JWT Token Generation
String generateToken(Authentication auth)

// JWT Validation
boolean validateToken(String token)

// Security Filter Chain
SecurityFilterChain with role-based endpoint protection
```

### Query Optimization
```java
// Example: Preventing N+1 queries
@Query("SELECT j FROM Job j LEFT JOIN FETCH j.recruiter r 
        LEFT JOIN FETCH r.user WHERE j.id = :id")
Optional<Job> findByIdWithRecruiter(@Param("id") Long id);
```

### Authorization
```java
// Method-level security
@PreAuthorize("hasRole('RECRUITER')")
public JobResponse createJob(...)

// Route-level security in SecurityConfig
.requestMatchers("/api/admin/**").hasRole("ADMIN")
```

## API Endpoints Summary

### Public Endpoints
- POST /api/auth/register - User registration
- POST /api/auth/login - User authentication
- GET /api/jobs - List active jobs (paginated)
- GET /api/jobs/{id} - Get job details
- GET /api/jobs/search - Search jobs by keyword

### Recruiter Endpoints (Requires RECRUITER role)
- POST /api/jobs - Create job posting
- PUT /api/jobs/{id} - Update job posting
- DELETE /api/jobs/{id} - Delete job posting
- GET /api/jobs/my-jobs - Get recruiter's jobs
- GET /api/applications/job/{jobId} - View applications for job
- PATCH /api/applications/{id}/status - Update application status

### Candidate Endpoints (Requires CANDIDATE role)
- POST /api/applications - Apply for job
- GET /api/applications/my-applications - View my applications
- DELETE /api/applications/{id} - Withdraw application

### Admin Endpoints (Requires ADMIN role)
- GET /api/admin/users - List all users
- GET /api/admin/users/{id} - Get user details
- PATCH /api/admin/users/{id}/toggle-status - Enable/disable user
- DELETE /api/admin/users/{id} - Delete user

## Database Schema

### Core Tables
1. **users** - User authentication and core info
2. **roles** - Available system roles
3. **user_roles** - Many-to-many relationship
4. **recruiters** - Recruiter-specific profile
5. **candidates** - Candidate-specific profile
6. **jobs** - Job postings
7. **job_applications** - Applications for jobs

### Key Relationships
- User can have multiple roles
- User has one Recruiter profile OR one Candidate profile
- Recruiter can post multiple Jobs
- Job can have multiple Applications
- Candidate can submit multiple Applications

## Request/Response Flow

### Example: Apply for Job

1. **Request**: Candidate sends POST /api/applications
   ```json
   {
     "jobId": 1,
     "coverLetter": "I am interested..."
   }
   ```

2. **JWT Filter**: Validates token and extracts user email

3. **Controller**: Receives request, validates input
   ```java
   @PostMapping
   @PreAuthorize("hasRole('CANDIDATE')")
   public ResponseEntity<ApiResponse<ApplicationResponse>> applyForJob(...)
   ```

4. **Service Layer**: 
   - Fetches candidate profile
   - Validates job exists and is active
   - Checks if already applied
   - Creates application

5. **Repository**: Saves to database with proper relationships

6. **Response**: Returns ApplicationResponse DTO
   ```json
   {
     "success": true,
     "message": "Application submitted successfully",
     "data": { ... },
     "timestamp": "2024-02-05T10:30:00"
   }
   ```

## Code Quality Features

### 1. Proper Separation of Concerns
- Controllers handle HTTP requests/responses only
- Services contain business logic
- Repositories handle data access
- DTOs for data transfer
- Entities for database mapping

### 2. Exception Handling
```java
@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ApiResponse<Object>> handleResourceNotFound(...)
    
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse<Map<String, String>>> handleValidation(...)
}
```

### 3. Input Validation
```java
public class RegisterRequest {
    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;
    
    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;
}
```

### 4. Transaction Management
```java
@Transactional
public AuthResponse register(RegisterRequest request) {
    // Multiple database operations in single transaction
    User user = userRepository.save(user);
    recruiterRepository.save(recruiter);
    // All or nothing - ensures data consistency
}
```

## Why This Project Stands Out for Internships

### 1. Enterprise Patterns
- Uses design patterns commonly seen in production systems
- Clean architecture that scales well
- Proper layer separation

### 2. Security Implementation
- Industry-standard JWT authentication
- Role-based access control
- Secure password handling

### 3. Best Practices
- DTOs prevent entity exposure
- Global exception handling
- Proper validation
- Transaction management
- Query optimization

### 4. Real-world Features
- Pagination for large datasets
- Search functionality
- Audit fields (timestamps)
- Relationship management
- Status tracking (application status)

### 5. Production-Ready Code
- Comprehensive error handling
- Proper HTTP status codes
- Meaningful error messages
- Security considerations
- Performance optimizations

## Interview Questions This Project Helps Answer

1. **How do you implement authentication in Spring Boot?**
   → JWT implementation with SecurityFilterChain

2. **Explain the N+1 query problem and how to solve it**
   → Fetch joins in custom JPQL queries

3. **How do you handle exceptions in Spring Boot?**
   → @ControllerAdvice with @ExceptionHandler methods

4. **What is the difference between @Controller and @RestController?**
   → Demonstrated in code with @RestController usage

5. **How do you implement pagination?**
   → Pageable parameter and Page<T> return types

6. **Explain JPA relationships**
   → All relationship types implemented (One-to-One, One-to-Many, Many-to-Many)

7. **How do you secure REST APIs?**
   → Spring Security with JWT, role-based access control

8. **What are DTOs and why use them?**
   → Separate request/response DTOs prevent entity exposure

9. **How do you validate request data?**
   → Jakarta Validation annotations

10. **Explain transaction management**
    → @Transactional usage for data consistency

## File Count and Structure

### Total Files: 40+

**Entities**: 6 files
- User, Role, Recruiter, Candidate, Job, JobApplication

**DTOs**: 10+ files
- Request DTOs: RegisterRequest, LoginRequest, JobRequest, ApplicationRequest
- Response DTOs: AuthResponse, JobResponse, ApplicationResponse, UserResponse, etc.

**Repositories**: 6 files
- One for each entity with custom query methods

**Services**: 8 files
- 4 interfaces + 4 implementations

**Controllers**: 4 files
- AuthController, JobController, ApplicationController, AdminController

**Security**: 3 files
- JwtTokenProvider, JwtAuthenticationFilter, CustomUserDetailsService

**Config**: 2 files
- SecurityConfig, DataInitializer

**Exception**: 4 files
- GlobalExceptionHandler + 3 custom exceptions

**Others**: pom.xml, application.yml, README, API docs

## Learning Outcomes

By studying this project, you will understand:

1. ✅ Spring Boot application structure
2. ✅ REST API design principles
3. ✅ JWT authentication implementation
4. ✅ Spring Security configuration
5. ✅ JPA relationships and queries
6. ✅ DTO pattern and why it matters
7. ✅ Exception handling strategies
8. ✅ Input validation techniques
9. ✅ Pagination and sorting
10. ✅ Transaction management
11. ✅ Query optimization
12. ✅ Role-based authorization
13. ✅ Clean code architecture
14. ✅ Maven dependency management
15. ✅ Production deployment considerations

## Next Steps for Enhancement

1. Add Swagger/OpenAPI documentation
2. Implement unit and integration tests
3. Add Docker containerization
4. Set up CI/CD pipeline
5. Add caching (Redis)
6. Implement file upload for resumes
7. Add email notifications
8. Create frontend (React/Angular)
9. Deploy to cloud (AWS/Azure)
10. Add monitoring (Prometheus/Grafana)

---

This project demonstrates **production-level Spring Boot development** and showcases the skills required for a **Java Backend Internship** position.
