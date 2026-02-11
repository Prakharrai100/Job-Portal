# Job Portal Backend - Spring Boot

A production-ready Job Portal REST API built with Spring Boot 3, Spring Security, JWT authentication, and PostgreSQL.

## Features

✅ **Authentication & Authorization**
- JWT-based authentication
- Role-based access control (ADMIN, RECRUITER, CANDIDATE)
- Secure password encryption with BCrypt

✅ **Job Management**
- CRUD operations for job postings
- Job search and filtering
- Pagination and sorting

✅ **Application Management**
- Candidates can apply for jobs
- Recruiters can view and manage applications
- Application status tracking

✅ **Admin Panel**
- User management
- Enable/disable users
- View all users with pagination

✅ **Advanced Features**
- N+1 query prevention with fetch joins
- Global exception handling
- Request validation
- Proper DTOs for request/response
- Clean architecture with service layer

## Tech Stack

- **Java**: 17
- **Spring Boot**: 3.2.0
- **Spring Security**: JWT Authentication
- **Spring Data JPA**: Hibernate
- **Database**: PostgreSQL
- **Build Tool**: Maven
- **JWT**: JJWT 0.12.3
- **Lombok**: Reduce boilerplate code

## Project Structure

```
job-portal/
├── src/main/java/com/jobportal/
│   ├── config/              # Configuration classes
│   │   ├── SecurityConfig.java
│   │   └── DataInitializer.java
│   ├── controller/          # REST controllers
│   │   ├── AuthController.java
│   │   ├── JobController.java
│   │   ├── ApplicationController.java
│   │   └── AdminController.java
│   ├── dto/
│   │   ├── request/         # Request DTOs
│   │   └── response/        # Response DTOs
│   ├── entity/              # JPA entities
│   │   ├── User.java
│   │   ├── Role.java
│   │   ├── Recruiter.java
│   │   ├── Candidate.java
│   │   ├── Job.java
│   │   └── JobApplication.java
│   ├── repository/          # JPA repositories
│   ├── service/             # Business logic
│   │   └── impl/            # Service implementations
│   ├── security/            # Security components
│   │   ├── JwtTokenProvider.java
│   │   ├── JwtAuthenticationFilter.java
│   │   └── CustomUserDetailsService.java
│   ├── exception/           # Custom exceptions & handler
│   │   ├── GlobalExceptionHandler.java
│   │   ├── ResourceNotFoundException.java
│   │   ├── BadRequestException.java
│   │   └── UnauthorizedException.java
│   └── JobPortalApplication.java
├── src/main/resources/
│   └── application.yml
├── pom.xml
└── API_DOCUMENTATION.md
```

## Database Schema

### Users Table
```sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### Roles Table
```sql
CREATE TABLE roles (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(20) UNIQUE NOT NULL
);
```

### User_Roles Table (Many-to-Many)
```sql
CREATE TABLE user_roles (
    user_id BIGINT REFERENCES users(id),
    role_id BIGINT REFERENCES roles(id),
    PRIMARY KEY (user_id, role_id)
);
```

### Recruiters Table
```sql
CREATE TABLE recruiters (
    id BIGSERIAL PRIMARY KEY,
    company_name VARCHAR(200) NOT NULL,
    company_description VARCHAR(500),
    website VARCHAR(200),
    user_id BIGINT UNIQUE REFERENCES users(id)
);
```

### Candidates Table
```sql
CREATE TABLE candidates (
    id BIGSERIAL PRIMARY KEY,
    full_name VARCHAR(100),
    resume_url VARCHAR(500),
    phone VARCHAR(20),
    skills VARCHAR(1000),
    bio TEXT,
    user_id BIGINT UNIQUE REFERENCES users(id)
);
```

### Jobs Table
```sql
CREATE TABLE jobs (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(100),
    salary DECIMAL(12,2),
    experience_level VARCHAR(50),
    job_type VARCHAR(50),
    industry VARCHAR(100),
    requirements TEXT,
    responsibilities TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    recruiter_id BIGINT REFERENCES recruiters(id),
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

### Job_Applications Table
```sql
CREATE TABLE job_applications (
    id BIGSERIAL PRIMARY KEY,
    job_id BIGINT REFERENCES jobs(id),
    candidate_id BIGINT REFERENCES candidates(id),
    status VARCHAR(20) NOT NULL,
    cover_letter TEXT,
    rejection_reason TEXT,
    applied_at TIMESTAMP,
    updated_at TIMESTAMP,
    UNIQUE(job_id, candidate_id)
);
```

## Setup Instructions

### Prerequisites
- Java 17 or higher
- PostgreSQL 12 or higher
- Maven 3.6+

### 1. Clone the Repository
```bash
git clone <repository-url>
cd job-portal
```

### 2. Configure Database
Create a PostgreSQL database:
```sql
CREATE DATABASE jobportal_db;
```

Update `src/main/resources/application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/jobportal_db
    username: your_username
    password: your_password
```

### 3. Update JWT Secret (Important!)
Generate a new Base64 encoded secret key for production:
```bash
openssl rand -base64 64
```

Update in `application.yml`:
```yaml
jwt:
  secret: YOUR_GENERATED_SECRET_HERE
```

### 4. Build the Project
```bash
mvn clean install
```

### 5. Run the Application
```bash
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Jobs (Public)
- `GET /api/jobs` - Get all active jobs (paginated)
- `GET /api/jobs/{id}` - Get job by ID
- `GET /api/jobs/search?keyword=java` - Search jobs

### Jobs (Recruiter)
- `POST /api/jobs` - Create new job
- `PUT /api/jobs/{id}` - Update job
- `DELETE /api/jobs/{id}` - Delete job
- `GET /api/jobs/my-jobs` - Get recruiter's jobs

### Applications (Candidate)
- `POST /api/applications` - Apply for a job
- `GET /api/applications/my-applications` - Get my applications
- `DELETE /api/applications/{id}` - Withdraw application

### Applications (Recruiter)
- `GET /api/applications/job/{jobId}` - Get applications for specific job
- `GET /api/applications/recruiter/all` - Get all applications
- `PATCH /api/applications/{id}/status` - Update application status

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/{id}` - Get user by ID
- `PATCH /api/admin/users/{id}/toggle-status` - Enable/disable user
- `DELETE /api/admin/users/{id}` - Delete user

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for detailed API documentation with examples.

## Testing

### Register a Recruiter
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "recruiter@company.com",
    "password": "password123",
    "role": "ROLE_RECRUITER",
    "companyName": "Tech Corp"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "recruiter@company.com",
    "password": "password123"
  }'
```

### Create Job (with JWT token)
```bash
curl -X POST http://localhost:8080/api/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "Senior Java Developer",
    "description": "We are looking for an experienced developer",
    "location": "San Francisco",
    "salary": 120000,
    "experienceLevel": "Senior",
    "jobType": "Full-time"
  }'
```

## Security Features

1. **JWT Authentication**: Stateless authentication using JSON Web Tokens
2. **Password Encryption**: BCrypt hashing for secure password storage
3. **Role-Based Access Control**: Fine-grained authorization with `@PreAuthorize`
4. **CSRF Protection**: Disabled for stateless REST API
5. **SQL Injection Prevention**: JPA/Hibernate parameterized queries
6. **Input Validation**: Jakarta Validation annotations

## Best Practices Implemented

1. **Clean Architecture**: Separation of concerns with Controller → Service → Repository
2. **DTOs**: No entity exposure in API responses
3. **Exception Handling**: Global exception handler with meaningful error messages
4. **Pagination**: All list endpoints support pagination and sorting
5. **N+1 Query Prevention**: Strategic use of fetch joins
6. **Transaction Management**: `@Transactional` for data consistency
7. **Lombok**: Reduces boilerplate code
8. **Builder Pattern**: For entity and DTO construction
9. **Indexes**: Database indexes on frequently queried fields
10. **Audit Fields**: CreatedAt and UpdatedAt timestamps

## Common Issues & Solutions

### Issue 1: Connection refused to PostgreSQL
**Solution**: Ensure PostgreSQL is running
```bash
# Start PostgreSQL (macOS)
brew services start postgresql

# Start PostgreSQL (Linux)
sudo systemctl start postgresql
```

### Issue 2: JWT token expired
**Solution**: Login again to get a new token. Token validity is 24 hours by default.

### Issue 3: "Role not found" error during registration
**Solution**: The DataInitializer should auto-create roles on startup. If not, manually insert:
```sql
INSERT INTO roles (name) VALUES ('ROLE_ADMIN'), ('ROLE_RECRUITER'), ('ROLE_CANDIDATE');
```

## Production Deployment Checklist

- [ ] Change JWT secret to a strong random value
- [ ] Update database credentials
- [ ] Set `spring.jpa.hibernate.ddl-auto=validate` (not `update`)
- [ ] Enable HTTPS
- [ ] Configure CORS for frontend domain
- [ ] Set up proper logging
- [ ] Configure production database (connection pooling)
- [ ] Set up monitoring and alerts
- [ ] Implement rate limiting
- [ ] Add API documentation (Swagger/OpenAPI)
- [ ] Set up CI/CD pipeline

## Future Enhancements

- [ ] Email notifications for application status
- [ ] Resume upload functionality
- [ ] Advanced job filtering (salary range, experience, etc.)
- [ ] Saved jobs feature
- [ ] Job recommendations based on candidate skills
- [ ] Interview scheduling
- [ ] Chat between recruiters and candidates
- [ ] Analytics dashboard for recruiters
- [ ] OAuth2 login (Google, LinkedIn)
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Contact

For questions or feedback, please contact [your-email@example.com]

---

**Built with ❤️ using Spring Boot**
