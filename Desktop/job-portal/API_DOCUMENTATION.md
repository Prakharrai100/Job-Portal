# Job Portal API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## 1. Authentication Endpoints

### 1.1 Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "email": "recruiter@company.com",
  "password": "password123",
  "role": "ROLE_RECRUITER",
  "companyName": "Tech Corp",
  "companyDescription": "Leading technology company",
  "website": "https://techcorp.com"
}
```

**For Candidate Registration:**
```json
{
  "email": "candidate@email.com",
  "password": "password123",
  "role": "ROLE_CANDIDATE",
  "fullName": "John Doe",
  "phone": "+1234567890",
  "skills": "Java, Spring Boot, React",
  "bio": "Experienced software developer"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "type": "Bearer",
    "userId": 1,
    "email": "recruiter@company.com",
    "roles": ["ROLE_RECRUITER"]
  },
  "timestamp": "2024-02-05T10:30:00"
}
```

### 1.2 Login
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "recruiter@company.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "type": "Bearer",
    "userId": 1,
    "email": "recruiter@company.com",
    "roles": ["ROLE_RECRUITER"]
  },
  "timestamp": "2024-02-05T10:30:00"
}
```

---

## 2. Job Endpoints

### 2.1 Create Job (Recruiter Only)
**POST** `/jobs`

**Headers:**
```
Authorization: Bearer <recruiter_token>
```

**Request Body:**
```json
{
  "title": "Senior Java Developer",
  "description": "We are looking for an experienced Java developer...",
  "location": "San Francisco, CA",
  "salary": 120000,
  "experienceLevel": "Senior",
  "jobType": "Full-time",
  "industry": "Technology",
  "requirements": "5+ years of Java experience, Spring Boot, Microservices",
  "responsibilities": "Design and develop scalable applications",
  "isActive": true
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Job created successfully",
  "data": {
    "id": 1,
    "title": "Senior Java Developer",
    "description": "We are looking for an experienced Java developer...",
    "location": "San Francisco, CA",
    "salary": 120000,
    "experienceLevel": "Senior",
    "jobType": "Full-time",
    "industry": "Technology",
    "requirements": "5+ years of Java experience, Spring Boot, Microservices",
    "responsibilities": "Design and develop scalable applications",
    "isActive": true,
    "recruiter": {
      "id": 1,
      "companyName": "Tech Corp",
      "companyDescription": "Leading technology company",
      "website": "https://techcorp.com"
    },
    "createdAt": "2024-02-05T10:30:00",
    "updatedAt": "2024-02-05T10:30:00",
    "totalApplications": 0
  },
  "timestamp": "2024-02-05T10:30:00"
}
```

### 2.2 Update Job (Recruiter Only)
**PUT** `/jobs/{jobId}`

**Headers:**
```
Authorization: Bearer <recruiter_token>
```

**Request Body:**
```json
{
  "title": "Senior Java Developer (Updated)",
  "salary": 130000,
  "isActive": false
}
```

**Response (200 OK):** Same as create job response

### 2.3 Delete Job (Recruiter Only)
**DELETE** `/jobs/{jobId}`

**Headers:**
```
Authorization: Bearer <recruiter_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Job deleted successfully",
  "data": null,
  "timestamp": "2024-02-05T10:30:00"
}
```

### 2.4 Get Job by ID (Public)
**GET** `/jobs/{jobId}`

**Response (200 OK):** Same as create job response

### 2.5 Get All Active Jobs (Public)
**GET** `/jobs?page=0&size=10&sortBy=createdAt&sortDir=DESC`

**Query Parameters:**
- `page`: Page number (default: 0)
- `size`: Page size (default: 10)
- `sortBy`: Sort field (default: createdAt)
- `sortDir`: Sort direction - ASC/DESC (default: DESC)

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Jobs retrieved successfully",
  "data": {
    "content": [
      {
        "id": 1,
        "title": "Senior Java Developer",
        "description": "...",
        "location": "San Francisco, CA",
        "salary": 120000,
        "experienceLevel": "Senior",
        "jobType": "Full-time",
        "industry": "Technology",
        "requirements": "...",
        "responsibilities": "...",
        "isActive": true,
        "recruiter": {
          "id": 1,
          "companyName": "Tech Corp",
          "companyDescription": "Leading technology company",
          "website": "https://techcorp.com"
        },
        "createdAt": "2024-02-05T10:30:00",
        "updatedAt": "2024-02-05T10:30:00",
        "totalApplications": 5
      }
    ],
    "pageable": {
      "pageNumber": 0,
      "pageSize": 10,
      "sort": {
        "sorted": true,
        "unsorted": false,
        "empty": false
      },
      "offset": 0,
      "paged": true,
      "unpaged": false
    },
    "totalPages": 1,
    "totalElements": 1,
    "last": true,
    "size": 10,
    "number": 0,
    "sort": {
      "sorted": true,
      "unsorted": false,
      "empty": false
    },
    "numberOfElements": 1,
    "first": true,
    "empty": false
  },
  "timestamp": "2024-02-05T10:30:00"
}
```

### 2.6 Search Jobs (Public)
**GET** `/jobs/search?keyword=java&page=0&size=10`

**Query Parameters:**
- `keyword`: Search keyword (searches in title and location)
- `page`: Page number (default: 0)
- `size`: Page size (default: 10)

**Response (200 OK):** Same paginated format as Get All Jobs

### 2.7 Get My Jobs (Recruiter Only)
**GET** `/jobs/my-jobs?page=0&size=10`

**Headers:**
```
Authorization: Bearer <recruiter_token>
```

**Response (200 OK):** Same paginated format as Get All Jobs

---

## 3. Application Endpoints

### 3.1 Apply for Job (Candidate Only)
**POST** `/applications`

**Headers:**
```
Authorization: Bearer <candidate_token>
```

**Request Body:**
```json
{
  "jobId": 1,
  "coverLetter": "I am very interested in this position because..."
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Application submitted successfully",
  "data": {
    "id": 1,
    "jobId": 1,
    "jobTitle": "Senior Java Developer",
    "companyName": "Tech Corp",
    "candidate": {
      "id": 1,
      "fullName": "John Doe",
      "email": "candidate@email.com",
      "phone": "+1234567890",
      "skills": "Java, Spring Boot, React",
      "resumeUrl": null
    },
    "status": "PENDING",
    "coverLetter": "I am very interested in this position because...",
    "rejectionReason": null,
    "appliedAt": "2024-02-05T10:30:00",
    "updatedAt": "2024-02-05T10:30:00"
  },
  "timestamp": "2024-02-05T10:30:00"
}
```

### 3.2 Get My Applications (Candidate Only)
**GET** `/applications/my-applications?page=0&size=10`

**Headers:**
```
Authorization: Bearer <candidate_token>
```

**Response (200 OK):** Paginated list of applications

### 3.3 Get Applications for Job (Recruiter Only)
**GET** `/applications/job/{jobId}?page=0&size=10`

**Headers:**
```
Authorization: Bearer <recruiter_token>
```

**Response (200 OK):** Paginated list of applications for the specific job

### 3.4 Get All Applications for Recruiter (Recruiter Only)
**GET** `/applications/recruiter/all?page=0&size=10`

**Headers:**
```
Authorization: Bearer <recruiter_token>
```

**Response (200 OK):** Paginated list of all applications for recruiter's jobs

### 3.5 Update Application Status (Recruiter Only)
**PATCH** `/applications/{applicationId}/status`

**Headers:**
```
Authorization: Bearer <recruiter_token>
```

**Request Body:**
```json
{
  "status": "SHORTLISTED"
}
```

**For Rejection:**
```json
{
  "status": "REJECTED",
  "rejectionReason": "We decided to move forward with other candidates"
}
```

**Status Options:**
- PENDING
- REVIEWING
- SHORTLISTED
- INTERVIEW_SCHEDULED
- REJECTED
- ACCEPTED

**Response (200 OK):** Updated application details

### 3.6 Withdraw Application (Candidate Only)
**DELETE** `/applications/{applicationId}`

**Headers:**
```
Authorization: Bearer <candidate_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Application withdrawn successfully",
  "data": null,
  "timestamp": "2024-02-05T10:30:00"
}
```

---

## 4. Admin Endpoints

### 4.1 Get All Users (Admin Only)
**GET** `/admin/users?page=0&size=10&sortBy=createdAt&sortDir=DESC`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Users retrieved successfully",
  "data": {
    "content": [
      {
        "id": 1,
        "email": "recruiter@company.com",
        "enabled": true,
        "roles": ["ROLE_RECRUITER"],
        "createdAt": "2024-02-05T10:30:00",
        "recruiterProfile": {
          "id": 1,
          "companyName": "Tech Corp",
          "companyDescription": "Leading technology company",
          "website": "https://techcorp.com"
        },
        "candidateProfile": null
      }
    ],
    "totalPages": 1,
    "totalElements": 1,
    "size": 10,
    "number": 0
  },
  "timestamp": "2024-02-05T10:30:00"
}
```

### 4.2 Get User by ID (Admin Only)
**GET** `/admin/users/{userId}`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):** Single user details

### 4.3 Toggle User Status (Admin Only)
**PATCH** `/admin/users/{userId}/toggle-status`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):** Updated user details with toggled enabled status

### 4.4 Delete User (Admin Only)
**DELETE** `/admin/users/{userId}`

**Headers:**
```
Authorization: Bearer <admin_token>
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": null,
  "timestamp": "2024-02-05T10:30:00"
}
```

---

## Error Responses

### Validation Error (400 Bad Request)
```json
{
  "success": false,
  "message": "Validation failed",
  "data": {
    "email": "Email must be valid",
    "password": "Password must be at least 6 characters"
  },
  "timestamp": "2024-02-05T10:30:00"
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "message": "Invalid email or password",
  "data": null,
  "timestamp": "2024-02-05T10:30:00"
}
```

### Forbidden (403)
```json
{
  "success": false,
  "message": "You don't have permission to access this resource",
  "data": null,
  "timestamp": "2024-02-05T10:30:00"
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Job not found with id : '999'",
  "data": null,
  "timestamp": "2024-02-05T10:30:00"
}
```

### Internal Server Error (500)
```json
{
  "success": false,
  "message": "An internal server error occurred",
  "data": null,
  "timestamp": "2024-02-05T10:30:00"
}
```

---

## Testing Flow

### 1. Register Admin
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@jobportal.com",
    "password": "admin123",
    "role": "ROLE_ADMIN"
  }'
```

### 2. Register Recruiter
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "recruiter@company.com",
    "password": "recruiter123",
    "role": "ROLE_RECRUITER",
    "companyName": "Tech Corp",
    "companyDescription": "Leading tech company",
    "website": "https://techcorp.com"
  }'
```

### 3. Register Candidate
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate@email.com",
    "password": "candidate123",
    "role": "ROLE_CANDIDATE",
    "fullName": "John Doe",
    "phone": "+1234567890",
    "skills": "Java, Spring Boot, React"
  }'
```

### 4. Login and Get Token
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "recruiter@company.com",
    "password": "recruiter123"
  }'
```

### 5. Create Job (use token from step 4)
```bash
curl -X POST http://localhost:8080/api/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "title": "Senior Java Developer",
    "description": "We are looking for an experienced Java developer",
    "location": "San Francisco, CA",
    "salary": 120000,
    "experienceLevel": "Senior",
    "jobType": "Full-time",
    "industry": "Technology",
    "requirements": "5+ years Java experience",
    "responsibilities": "Design and develop applications",
    "isActive": true
  }'
```

### 6. Apply for Job (login as candidate first)
```bash
curl -X POST http://localhost:8080/api/applications \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer CANDIDATE_TOKEN_HERE" \
  -d '{
    "jobId": 1,
    "coverLetter": "I am very interested in this position"
  }'
```
