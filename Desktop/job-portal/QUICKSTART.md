# Quick Start Guide - Job Portal Backend

Get the Job Portal backend running in 5 minutes!

## Prerequisites

Make sure you have installed:
- ✅ Java 17 or higher ([Download](https://adoptium.net/))
- ✅ PostgreSQL 12+ ([Download](https://www.postgresql.org/download/))
- ✅ Maven 3.6+ (or use included mvnw)

## Step 1: Setup Database (2 minutes)

### Option A: Using PostgreSQL Command Line
```bash
# Start PostgreSQL
# macOS: brew services start postgresql
# Linux: sudo systemctl start postgresql
# Windows: Start from Services

# Create database
psql -U postgres
CREATE DATABASE jobportal_db;
\q
```

### Option B: Using pgAdmin
1. Open pgAdmin
2. Right-click on "Databases"
3. Create → Database
4. Name: `jobportal_db`
5. Click "Save"

## Step 2: Configure Database Connection (1 minute)

Edit `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/jobportal_db
    username: postgres  # Your PostgreSQL username
    password: postgres  # Your PostgreSQL password
```

💡 **Default PostgreSQL Credentials:**
- Username: `postgres`
- Password: `postgres` (or what you set during installation)

## Step 3: Run the Application (1 minute)

### Option A: Using Maven
```bash
cd job-portal
mvn spring-boot:run
```

### Option B: Using Maven Wrapper (no Maven installation needed)
```bash
cd job-portal
./mvnw spring-boot:run        # macOS/Linux
mvnw.cmd spring-boot:run      # Windows
```

### Option C: Using IDE (IntelliJ IDEA, Eclipse, VS Code)
1. Import project as Maven project
2. Wait for dependencies to download
3. Run `JobPortalApplication.java`

## Step 4: Verify It's Running (1 minute)

The application will start on **http://localhost:8080**

You should see:
```
Started JobPortalApplication in X seconds
Roles initialized successfully!
```

Test if it's working:
```bash
# Test with curl
curl http://localhost:8080/api/jobs

# Or open in browser
http://localhost:8080/api/jobs
```

Expected response:
```json
{
  "success": true,
  "message": "Jobs retrieved successfully",
  "data": {
    "content": [],
    "totalElements": 0
  }
}
```

## Step 5: Create Your First User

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

You'll get a response with a JWT token:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "userId": 1,
    "email": "recruiter@company.com",
    "roles": ["ROLE_RECRUITER"]
  }
}
```

**Save this token!** You'll need it for authenticated requests.

### Or Register a Candidate
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "candidate@email.com",
    "password": "password123",
    "role": "ROLE_CANDIDATE",
    "fullName": "John Doe",
    "skills": "Java, Spring Boot"
  }'
```

## Step 6: Create Your First Job (Recruiter Only)

Using the token from Step 5:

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
    "isActive": true
  }'
```

## Step 7: View All Jobs

```bash
curl http://localhost:8080/api/jobs
```

or visit in browser:
```
http://localhost:8080/api/jobs
```

## 🎉 You're All Set!

### What's Next?

1. **Read the Full Documentation**: `API_DOCUMENTATION.md`
2. **Explore All Endpoints**: Try candidate registration and job applications
3. **Test with Postman**: Import the endpoints and create a collection
4. **Build a Frontend**: Connect with React, Angular, or Vue

## Common Issues & Quick Fixes

### Issue 1: "Connection refused" to database
**Fix:**
```bash
# Check if PostgreSQL is running
# macOS
brew services list

# Linux
sudo systemctl status postgresql

# Start if not running
brew services start postgresql       # macOS
sudo systemctl start postgresql      # Linux
```

### Issue 2: "Access denied for user"
**Fix:** Update credentials in `application.yml` to match your PostgreSQL setup

### Issue 3: Port 8080 already in use
**Fix:** Either:
1. Stop the application using port 8080
2. Or change port in `application.yml`:
```yaml
server:
  port: 8081  # Use a different port
```

### Issue 4: "Role not found" error
**Fix:** The `DataInitializer` should auto-create roles. If not:
```sql
-- Connect to database
psql -U postgres -d jobportal_db

-- Insert roles manually
INSERT INTO roles (name) VALUES ('ROLE_ADMIN'), ('ROLE_RECRUITER'), ('ROLE_CANDIDATE');
```

## Testing with Postman

### 1. Import Endpoints
Create a new collection with these endpoints:

**Authentication:**
- POST `http://localhost:8080/api/auth/register`
- POST `http://localhost:8080/api/auth/login`

**Jobs:**
- GET `http://localhost:8080/api/jobs`
- POST `http://localhost:8080/api/jobs`
- GET `http://localhost:8080/api/jobs/{id}`

**Applications:**
- POST `http://localhost:8080/api/applications`
- GET `http://localhost:8080/api/applications/my-applications`

### 2. Set Authorization
After login:
1. Copy the token from response
2. In Postman: Authorization → Type: Bearer Token
3. Paste the token

## Development Tips

### Hot Reload
The project includes Spring Boot DevTools for automatic restart on code changes.

### View Database Tables
```bash
psql -U postgres -d jobportal_db

# List all tables
\dt

# View users table
SELECT * FROM users;

# View jobs
SELECT * FROM jobs;
```

### Check Application Logs
Logs are printed to console. Look for:
- `Started JobPortalApplication` - Application started
- `Roles initialized successfully!` - Database initialized
- Any errors will show stack traces

## Complete User Flow Example

### 1. Register Recruiter
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"recruiter@test.com","password":"pass123","role":"ROLE_RECRUITER","companyName":"TestCorp"}'
```

### 2. Login as Recruiter
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"recruiter@test.com","password":"pass123"}'
```
→ Copy the token

### 3. Create Job
```bash
curl -X POST http://localhost:8080/api/jobs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_RECRUITER_TOKEN" \
  -d '{"title":"Java Developer","description":"Great opportunity","location":"Remote","salary":100000,"isActive":true}'
```

### 4. Register Candidate
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"candidate@test.com","password":"pass123","role":"ROLE_CANDIDATE","fullName":"Jane Doe"}'
```
→ Copy the token

### 5. Apply for Job
```bash
curl -X POST http://localhost:8080/api/applications \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_CANDIDATE_TOKEN" \
  -d '{"jobId":1,"coverLetter":"I am very interested"}'
```

### 6. View Applications (as Recruiter)
```bash
curl -X GET http://localhost:8080/api/applications/job/1 \
  -H "Authorization: Bearer YOUR_RECRUITER_TOKEN"
```

## Need Help?

- 📖 **Full Documentation**: See `README.md` and `API_DOCUMENTATION.md`
- 🐛 **Found a Bug**: Check `DEPLOYMENT_CHECKLIST.md` troubleshooting section
- 💡 **Understanding the Code**: Read `PROJECT_SUMMARY.md`

---

**Happy Coding! 🚀**

Built with ❤️ using Spring Boot
