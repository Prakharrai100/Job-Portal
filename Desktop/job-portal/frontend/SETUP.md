# Job Portal Frontend - Setup Guide

## Quick Setup (5 Minutes)

### Step 1: Install Node.js

Download and install Node.js 16+ from https://nodejs.org

Verify installation:
```bash
node --version
npm --version
```

### Step 2: Extract and Navigate

```bash
cd job-portal-frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

This will install:
- React 18
- React Router 6
- Axios
- React Toastify
- React Icons
- JWT Decode

### Step 4: Start the Application

```bash
npm start
```

The browser will automatically open at **http://localhost:3000**

## First Time Usage

### 1. Register an Account

Choose between:
- **Job Seeker** (Candidate) - To browse and apply for jobs
- **Recruiter** - To post jobs and manage applications

### 2. Test the Application

**As Recruiter:**
1. Login → Create Job → Fill details → Post
2. Go to "My Jobs" → See your posting
3. Wait for applications

**As Candidate:**
1. Login → Browse Jobs
2. Click a job → View details → Apply
3. Go to "My Applications" → Track status

## Backend Connection

The frontend connects to: **http://localhost:8080/api**

**IMPORTANT:** Make sure your Spring Boot backend is running before using the frontend!

### Start Backend:

```bash
cd job-portal-backend
mvn spring-boot:run
```

### Change API URL (if needed):

Edit `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://your-backend-url:port/api';
```

## Available Scripts

### `npm start`
Runs in development mode
Opens http://localhost:3000

### `npm run build`
Creates production build in `build/` folder

### `npm test`
Runs test suite

## Features Demo

### Browse Jobs (No Login Required)
- Visit http://localhost:3000
- See all active job listings
- Search by keyword
- View job details

### Apply for Jobs (Candidate)
1. Register as "Job Seeker"
2. Browse jobs
3. Click "Apply" button
4. Add cover letter (optional)
5. Submit application

### Post Jobs (Recruiter)
1. Register as "Recruiter"
2. Fill company details
3. Click "Post Job"
4. Fill job details
5. Submit

### Track Applications
- **Candidates:** My Applications page
- **Recruiters:** My Jobs → View applications

## Troubleshooting

### Port 3000 Already in Use

```bash
# Kill process on port 3000
# Mac/Linux:
lsof -ti:3000 | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

Or change port in package.json:
```json
"start": "PORT=3001 react-scripts start"
```

### Backend Connection Failed

**Error:** "Network Error" or "Failed to fetch"

**Solutions:**
1. Ensure backend is running on port 8080
2. Check backend URL in `src/services/api.js`
3. Verify CORS is enabled in Spring Boot backend

Add to Spring Boot if needed:
```java
@CrossOrigin(origins = "http://localhost:3000")
```

### Login Not Working

1. Check browser console for errors
2. Verify backend `/api/auth/login` is working
3. Clear localStorage: `localStorage.clear()`
4. Try registering a new account

### Blank Page After Login

1. Check browser console
2. Verify JWT token is being saved
3. Check user roles are correct
4. Clear cache and refresh

### npm install Errors

```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

```bash
# Update dependencies
npm update

# Or reinstall
rm -rf node_modules
npm install
```

## Project Structure

```
job-portal-frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # Reusable components
│   │   ├── Navbar.js
│   │   └── PrivateRoute.js
│   ├── pages/             # Page components
│   │   ├── Home.js
│   │   ├── Login.js
│   │   ├── Register.js
│   │   ├── JobDetails.js
│   │   ├── CreateJob.js
│   │   ├── MyJobs.js
│   │   ├── MyApplications.js
│   │   └── *Dashboard.js
│   ├── services/          # API services
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── jobService.js
│   │   └── applicationService.js
│   ├── App.js             # Main component
│   ├── index.js           # Entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies
└── README.md             # Documentation
```

## Default Test Accounts

After backend is running, create these accounts:

**Recruiter:**
- Email: recruiter@test.com
- Password: password123
- Company: Test Company

**Candidate:**
- Email: candidate@test.com  
- Password: password123
- Name: John Doe

## Environment Setup (Optional)

Create `.env` file in root:

```env
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_NAME=Job Portal
```

Use in code:
```javascript
const API_URL = process.env.REACT_APP_API_URL;
```

## Production Build

### 1. Build

```bash
npm run build
```

Creates optimized production build in `build/` folder

### 2. Test Production Build

```bash
npm install -g serve
serve -s build -l 3000
```

### 3. Deploy

**Option A: Deploy to Netlify**
1. Push code to GitHub
2. Connect repository in Netlify
3. Build command: `npm run build`
4. Publish directory: `build`

**Option B: Deploy with Backend**
1. Build frontend: `npm run build`
2. Copy `build/*` to backend `src/main/resources/static/`
3. Deploy backend (serves frontend automatically)

**Option C: Deploy to Vercel**
```bash
npm install -g vercel
vercel
```

## Performance Tips

1. **Enable Production Mode**
   ```bash
   npm run build
   ```

2. **Lazy Loading (Advanced)**
   ```javascript
   const Home = React.lazy(() => import('./pages/Home'));
   ```

3. **Optimize Images**
   - Use WebP format
   - Compress images before adding

## Security Checklist

- [x] JWT tokens stored securely
- [x] Protected routes require auth
- [x] Automatic logout on token expiry
- [x] Role-based access control
- [x] Input validation on forms
- [x] XSS protection (React default)

## Next Steps

1. ✅ Run `npm install`
2. ✅ Start backend server
3. ✅ Run `npm start`
4. ✅ Open http://localhost:3000
5. ✅ Register and test!

## Need Help?

1. Check README.md for detailed docs
2. Review browser console for errors
3. Verify backend API is accessible
4. Check network tab for failed requests

---

## Common Questions

**Q: Can I change the design?**
A: Yes! Edit `src/index.css` for global styles

**Q: How to add new pages?**
A: Create component in `src/pages/`, add route in `App.js`

**Q: How to add new API calls?**
A: Add function in appropriate service file in `src/services/`

**Q: Can I use TypeScript?**
A: Yes! Rename files to `.tsx` and add types

**Q: How to add more features?**
A: Follow existing patterns in components and services

---

**🎉 You're all set! Happy coding!**

Built for internship preparation and portfolio projects.
