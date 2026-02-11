# Architecture Overview - Job Portal Backend

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  (Postman, Browser, Mobile App, Frontend Application)          │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP/HTTPS Requests
                             │ (JSON payload)
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SPRING SECURITY LAYER                        │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  JwtAuthenticationFilter (Validates JWT Token)           │  │
│  │  → Extract token from Authorization header              │  │
│  │  → Validate token signature and expiration              │  │
│  │  → Load user details and set SecurityContext            │  │
│  └──────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  SecurityFilterChain (Route Authorization)               │  │
│  │  → Public: /api/auth/**, /api/jobs (GET)                │  │
│  │  → Admin: /api/admin/**                                  │  │
│  │  → Recruiter: /api/jobs (POST/PUT/DELETE)               │  │
│  │  → Candidate: /api/applications (POST)                  │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             │ Authorized Request
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                     CONTROLLER LAYER                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │   Auth       │  │    Job       │  │   Application        │  │
│  │ Controller   │  │ Controller   │  │   Controller         │  │
│  │              │  │              │  │                      │  │
│  │ - register   │  │ - createJob  │  │ - applyForJob        │  │
│  │ - login      │  │ - updateJob  │  │ - getMyApplications  │  │
│  └──────────────┘  │ - getAllJobs │  │ - updateStatus       │  │
│  ┌──────────────┐  │ - searchJobs │  └──────────────────────┘  │
│  │   Admin      │  └──────────────┘                             │
│  │ Controller   │                                               │
│  │              │  Responsibilities:                            │
│  │ - getUsers   │  - Receive HTTP requests                      │
│  │ - toggleUser │  - Validate @RequestBody                      │
│  │ - deleteUser │  - Extract Authentication                     │
│  └──────────────┘  - Return ResponseEntity<ApiResponse<T>>      │
└────────────────────────────┬────────────────────────────────────┘
                             │ Call Service Methods
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                      SERVICE LAYER                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │   Auth       │  │    Job       │  │   Application        │  │
│  │  Service     │  │  Service     │  │    Service           │  │
│  │              │  │              │  │                      │  │
│  │ - register() │  │ - createJob()│  │ - applyForJob()      │  │
│  │ - login()    │  │ - updateJob()│  │ - getApplications()  │  │
│  │ - generate   │  │ - deleteJob()│  │ - updateStatus()     │  │
│  │   JWT token  │  │ - searchJobs│  │ - authorize access   │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
│  ┌──────────────┐                                               │
│  │   User       │  Responsibilities:                            │
│  │  Service     │  - Business logic                             │
│  │              │  - Validation                                 │
│  │ - getUsers() │  - Authorization checks                       │
│  │ - toggleUser │  - Data transformation (Entity ↔ DTO)         │
│  └──────────────┘  - Transaction management (@Transactional)    │
└────────────────────────────┬────────────────────────────────────┘
                             │ Database Operations
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   REPOSITORY LAYER (Spring Data JPA)            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │    User      │  │     Job      │  │   JobApplication     │  │
│  │ Repository   │  │ Repository   │  │    Repository        │  │
│  │              │  │              │  │                      │  │
│  │ - findBy     │  │ - findBy     │  │ - findBy             │  │
│  │   Email()    │  │   Recruiter()│  │   CandidateId()      │  │
│  │ - save()     │  │ - search     │  │ - existsByJobAnd     │  │
│  │ - delete()   │  │   ActiveJobs │  │   Candidate()        │  │
│  └──────────────┘  │   WithFetch()│  │ - countByJobId()     │  │
│  ┌──────────────┐  └──────────────┘  └──────────────────────┘  │
│  │  Recruiter   │  ┌──────────────┐                             │
│  │ Repository   │  │  Candidate   │  Features:                 │
│  │              │  │ Repository   │  - CRUD operations         │
│  │ - findByUser │  │              │  - Custom queries (JPQL)   │
│  │   Id()       │  │ - findByUser │  - Pagination support      │
│  └──────────────┘  │   Id()       │  - Fetch joins (N+1 fix)   │
│                    └──────────────┘                             │
└────────────────────────────┬────────────────────────────────────┘
                             │ JDBC
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATABASE LAYER (PostgreSQL)                  │
│                                                                 │
│  Tables:                                                        │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  users  │  roles  │  user_roles  │  recruiters          │  │
│  │  candidates  │  jobs  │  job_applications               │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                                 │
│  Relationships:                                                 │
│  - User ←→ Roles (Many-to-Many via user_roles)                │
│  - User ←→ Recruiter (One-to-One)                             │
│  - User ←→ Candidate (One-to-One)                             │
│  - Recruiter ←→ Jobs (One-to-Many)                            │
│  - Job ←→ Applications (One-to-Many)                          │
│  - Candidate ←→ Applications (One-to-Many)                    │
└─────────────────────────────────────────────────────────────────┘
```

## Request/Response Flow

### Example: Candidate Applies for Job

```
1. CLIENT REQUEST
   ┌────────────────────────────────────┐
   │ POST /api/applications             │
   │ Authorization: Bearer <JWT>        │
   │ {                                  │
   │   "jobId": 1,                      │
   │   "coverLetter": "I'm interested"  │
   │ }                                  │
   └────────────────┬───────────────────┘
                    │
2. SECURITY FILTER │
   ┌────────────────▼───────────────────┐
   │ JwtAuthenticationFilter            │
   │ → Validate JWT token               │
   │ → Extract email from token         │
   │ → Load UserDetails                 │
   │ → Set SecurityContext              │
   │ → Check @PreAuthorize('CANDIDATE') │
   └────────────────┬───────────────────┘
                    │ ✓ Authorized
3. CONTROLLER       │
   ┌────────────────▼───────────────────┐
   │ ApplicationController              │
   │ → Validate @RequestBody            │
   │ → Extract Authentication           │
   │ → Call service method              │
   └────────────────┬───────────────────┘
                    │
4. SERVICE          │
   ┌────────────────▼───────────────────┐
   │ ApplicationService                 │
   │ → Find candidate by user email     │
   │ → Find job by ID                   │
   │ → Check if job is active           │
   │ → Check if already applied         │
   │ → Create JobApplication entity     │
   │ → Save to database                 │
   │ → Convert to ApplicationResponse   │
   └────────────────┬───────────────────┘
                    │
5. REPOSITORY       │
   ┌────────────────▼───────────────────┐
   │ ApplicationRepository              │
   │ → applicationRepository.save()     │
   │                                    │
   │ JobRepository                      │
   │ → findById()                       │
   │                                    │
   │ CandidateRepository                │
   │ → findByUserId()                   │
   └────────────────┬───────────────────┘
                    │
6. DATABASE         │
   ┌────────────────▼───────────────────┐
   │ PostgreSQL                         │
   │ → INSERT INTO job_applications     │
   │ → SELECT from jobs                 │
   │ → SELECT from candidates           │
   └────────────────┬───────────────────┘
                    │
7. RESPONSE         │
   ┌────────────────▼───────────────────┐
   │ {                                  │
   │   "success": true,                 │
   │   "message": "Application created",│
   │   "data": {                        │
   │     "id": 1,                       │
   │     "jobId": 1,                    │
   │     "status": "PENDING",           │
   │     "appliedAt": "2024-02-05..."   │
   │   }                                │
   │ }                                  │
   └────────────────────────────────────┘
```

## Security Flow

```
┌──────────────────────────────────────────────────────────────┐
│                    AUTHENTICATION FLOW                       │
└──────────────────────────────────────────────────────────────┘

1. User Registration
   POST /api/auth/register
   ┌────────────────────────────────────────────┐
   │ Client sends credentials                   │
   │ → email, password, role, profile data      │
   └────────────────┬───────────────────────────┘
                    ▼
   ┌────────────────────────────────────────────┐
   │ AuthService.register()                     │
   │ → Validate email not exists                │
   │ → Hash password (BCrypt)                   │
   │ → Create User entity                       │
   │ → Assign Role                              │
   │ → Create Recruiter/Candidate profile       │
   │ → Generate JWT token                       │
   └────────────────┬───────────────────────────┘
                    ▼
   ┌────────────────────────────────────────────┐
   │ Return JWT token + user info               │
   └────────────────────────────────────────────┘

2. User Login
   POST /api/auth/login
   ┌────────────────────────────────────────────┐
   │ Client sends email + password              │
   └────────────────┬───────────────────────────┘
                    ▼
   ┌────────────────────────────────────────────┐
   │ AuthenticationManager.authenticate()       │
   │ → CustomUserDetailsService loads user      │
   │ → PasswordEncoder verifies password        │
   │ → Creates Authentication object            │
   └────────────────┬───────────────────────────┘
                    ▼
   ┌────────────────────────────────────────────┐
   │ JwtTokenProvider.generateToken()           │
   │ → Create JWT with user email as subject   │
   │ → Sign with secret key                     │
   │ → Set expiration (24 hours)                │
   └────────────────┬───────────────────────────┘
                    ▼
   ┌────────────────────────────────────────────┐
   │ Return JWT token + user info               │
   └────────────────────────────────────────────┘

3. Protected Request
   GET /api/jobs/my-jobs (RECRUITER only)
   ┌────────────────────────────────────────────┐
   │ Client sends request with:                 │
   │ Authorization: Bearer <token>              │
   └────────────────┬───────────────────────────┘
                    ▼
   ┌────────────────────────────────────────────┐
   │ JwtAuthenticationFilter.doFilterInternal() │
   │ → Extract token from header                │
   │ → JwtTokenProvider.validateToken()         │
   │ → Extract email from token                 │
   │ → Load UserDetails with roles              │
   │ → Set SecurityContext                      │
   └────────────────┬───────────────────────────┘
                    ▼
   ┌────────────────────────────────────────────┐
   │ SecurityFilterChain checks authorization   │
   │ → @PreAuthorize("hasRole('RECRUITER')")    │
   │ → Verify user has RECRUITER role           │
   └────────────────┬───────────────────────────┘
                    ▼ ✓ Authorized
   ┌────────────────────────────────────────────┐
   │ Controller method executes                 │
   └────────────────────────────────────────────┘
```

## Data Flow - Entity to DTO Mapping

```
┌──────────────────────────────────────────────────────────────┐
│                  ENTITY → DTO CONVERSION                     │
└──────────────────────────────────────────────────────────────┘

Database (Entity)              Service Layer              API Response (DTO)
┌──────────────┐              ┌──────────────┐           ┌──────────────┐
│     Job      │              │   Service    │           │ JobResponse  │
│              │              │   .map()     │           │              │
│ - id         │──────────────▶│              │──────────▶│ - id         │
│ - title      │              │  Transform   │           │ - title      │
│ - salary     │              │  Business    │           │ - salary     │
│ - recruiter  │─────┐        │  Logic       │           │ - recruiter  │
│   ├─user     │     │        │              │           │   (summary)  │
│   └─company  │     │        └──────────────┘           │ - totalApps  │
│ - applications│────┘              │                    └──────────────┘
└──────────────┘                    │
                                    │ Why?
                                    ▼
                          ┌─────────────────────┐
                          │ Benefits:           │
                          │ - Security          │
                          │ - Flexibility       │
                          │ - No lazy loading   │
                          │   errors            │
                          │ - API versioning    │
                          │ - Clean responses   │
                          └─────────────────────┘
```

## Error Handling Flow

```
┌──────────────────────────────────────────────────────────────┐
│                   EXCEPTION HANDLING                         │
└──────────────────────────────────────────────────────────────┘

Request → Controller → Service
                        │
                        │ Exception Thrown
                        ▼
┌────────────────────────────────────────────────────────────┐
│ @ControllerAdvice GlobalExceptionHandler                  │
│                                                            │
│ @ExceptionHandler(ResourceNotFoundException.class)        │
│ → Returns 404 with message                                │
│                                                            │
│ @ExceptionHandler(BadRequestException.class)              │
│ → Returns 400 with message                                │
│                                                            │
│ @ExceptionHandler(UnauthorizedException.class)            │
│ → Returns 401 with message                                │
│                                                            │
│ @ExceptionHandler(AccessDeniedException.class)            │
│ → Returns 403 with message                                │
│                                                            │
│ @ExceptionHandler(MethodArgumentNotValidException.class)  │
│ → Returns 400 with field validation errors                │
│                                                            │
│ @ExceptionHandler(Exception.class)                        │
│ → Returns 500 with generic error message                  │
└────────────────────────┬───────────────────────────────────┘
                         │
                         ▼
              ┌──────────────────────┐
              │  ApiResponse<Object> │
              │  {                   │
              │    success: false    │
              │    message: "..."    │
              │    data: null/errors │
              │    timestamp: "..."  │
              │  }                   │
              └──────────────────────┘
```

## Component Interaction Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                  COMPONENT INTERACTIONS                     │
└─────────────────────────────────────────────────────────────┘

┌──────────────────┐
│  SecurityConfig  │──┐
└──────────────────┘  │
                      │ configures
┌──────────────────┐  │
│  JwtAuthFilter   │◀─┤
└──────────────────┘  │
        │             │
        │ uses        │
        ▼             │
┌──────────────────┐  │
│ JwtTokenProvider │  │
└──────────────────┘  │
                      │
┌──────────────────┐  │
│CustomUserDetails │◀─┘
│    Service       │
└──────────────────┘
        │
        │ loads from
        ▼
┌──────────────────┐
│  UserRepository  │
└──────────────────┘

┌──────────────────┐
│   Controllers    │
└──────────────────┘
        │
        │ calls
        ▼
┌──────────────────┐
│    Services      │
└──────────────────┘
        │
        │ uses
        ▼
┌──────────────────┐
│  Repositories    │
└──────────────────┘
        │
        │ persists
        ▼
┌──────────────────┐
│    Database      │
└──────────────────┘
```

---

This architecture follows:
- ✅ SOLID Principles
- ✅ Clean Architecture
- ✅ Separation of Concerns
- ✅ Dependency Injection
- ✅ Single Responsibility
- ✅ Industry Best Practices
