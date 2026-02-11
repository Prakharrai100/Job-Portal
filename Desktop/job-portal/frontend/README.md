# Job Portal Frontend - React Application

A modern, professional job portal frontend built with React, featuring a clean UI and seamless integration with the Spring Boot backend.

## 🚀 Features

### For Everyone
- **Browse Jobs** - Search and filter through job listings
- **Job Details** - View comprehensive job information
- **Responsive Design** - Works perfectly on all devices
- **Modern UI** - Clean, professional interface with smooth animations

### For Candidates
- **Easy Registration** - Quick signup process
- **Apply for Jobs** - One-click application with optional cover letter
- **Track Applications** - Monitor all your job applications
- **Application Status** - Real-time updates on application progress

### For Recruiters
- **Post Jobs** - Create detailed job listings
- **Manage Jobs** - Edit, delete, or close job postings
- **View Applications** - See all candidates who applied
- **Dashboard** - Overview of all your job postings and applications

### For Admins
- **User Management** - Manage all platform users
- **Analytics Dashboard** - View platform statistics

## 🛠️ Tech Stack

- **React 18** - Modern React with Hooks
- **React Router 6** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Toastify** - Beautiful notifications
- **React Icons** - Comprehensive icon library
- **JWT Decode** - Token management
- **CSS3** - Custom styling with CSS variables

## 📋 Prerequisites

- Node.js 16+ and npm
- Backend server running on http://localhost:8080

## ⚡ Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm start
```

The app will open at http://localhost:3000

### 3. Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.js       # Navigation bar
│   └── PrivateRoute.js # Protected route wrapper
├── pages/              # Page components
│   ├── Home.js         # Job listings
│   ├── Login.js        # Login page
│   ├── Register.js     # Registration page
│   ├── JobDetails.js   # Job details page
│   ├── CreateJob.js    # Job creation/editing
│   ├── MyJobs.js       # Recruiter's jobs
│   ├── MyApplications.js # Candidate's applications
│   ├── RecruiterDashboard.js
│   ├── CandidateDashboard.js
│   └── AdminDashboard.js
├── services/           # API services
│   ├── api.js          # Axios configuration
│   ├── authService.js  # Authentication
│   ├── jobService.js   # Job operations
│   └── applicationService.js # Application operations
├── App.js              # Main app component
├── index.js            # Entry point
└── index.css           # Global styles
```

## 🎨 Design Features

- **Modern Color Scheme** - Professional indigo/purple gradient
- **Smooth Animations** - Hover effects and transitions
- **Consistent Spacing** - Well-organized layout
- **Accessible** - WCAG compliant design
- **Mobile-First** - Responsive on all screen sizes

## 🔐 Authentication Flow

1. **Register** - Choose role (Candidate/Recruiter) and provide details
2. **Login** - Email and password authentication
3. **JWT Token** - Stored in localStorage
4. **Auto-Login** - Token persists across sessions
5. **Auto-Logout** - On token expiration or manual logout

## 📱 Key Pages

### Home Page
- Search bar with keyword search
- Job listings with pagination
- Filter by location, salary, job type
- Quick apply for candidates

### Job Details
- Comprehensive job information
- Company details
- Apply button (for candidates)
- Requirements and responsibilities

### Recruiter Dashboard
- Statistics (total jobs, applications)
- Post new job button
- Recent applications table
- Quick access to all jobs

### Candidate Dashboard
- Browse jobs
- View applications
- Track application status

### My Jobs (Recruiter)
- List of all posted jobs
- Edit/Delete actions
- View applications for each job
- Job status (Active/Closed)

### My Applications (Candidate)
- All submitted applications
- Application status tracking
- Withdraw application option
- View job details

## 🔧 Configuration

### API Base URL

Edit `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:8080/api';
```

Change this to your backend URL if different.

### JWT Token

Tokens are stored in localStorage:
- `token` - JWT authentication token
- `user` - User information (id, email, roles)

## 🎯 Features by Role

### Candidate Can:
✅ Browse and search jobs
✅ View job details
✅ Apply for jobs with cover letter
✅ Track application status
✅ Withdraw pending applications

### Recruiter Can:
✅ Post new jobs
✅ Edit job details
✅ Delete job postings
✅ View all applications
✅ See applicant details
✅ Close job postings

### Admin Can:
✅ View all users
✅ Manage user accounts
✅ View platform statistics

## 🐛 Troubleshooting

### Backend Connection Error

If you see "Network Error" or connection refused:

1. Ensure backend is running on http://localhost:8080
2. Check CORS is enabled in Spring Boot
3. Verify API endpoints match

### Login Issues

1. Clear localStorage: `localStorage.clear()`
2. Refresh the page
3. Check backend is returning proper JWT tokens

### Build Errors

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 Environment Variables (Optional)

Create `.env` file:

```
REACT_APP_API_URL=http://localhost:8080/api
```

Then update `src/services/api.js`:

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
```

## 🚀 Deployment

### Deploy to Netlify/Vercel

1. Build the project:
```bash
npm run build
```

2. Deploy the `build` folder

3. Add environment variable for production API URL

### Deploy with Backend

1. Build frontend: `npm run build`
2. Copy `build` folder to Spring Boot `src/main/resources/static`
3. Deploy as single application

## 🎨 Customization

### Change Color Theme

Edit `src/index.css` CSS variables:

```css
:root {
  --primary: #4F46E5;      /* Main color */
  --primary-dark: #4338CA;  /* Darker shade */
  --secondary: #10B981;     /* Success color */
}
```

### Modify Layout

Edit components in `src/components/` and `src/pages/`

## 📚 API Integration

All API calls are in `src/services/`:

- **authService.js** - Login, register, logout
- **jobService.js** - Job CRUD operations
- **applicationService.js** - Application management

### Adding New API Endpoint

1. Add function in appropriate service file
2. Use the `api` instance from `api.js`
3. Handle errors with try-catch
4. Show toast notifications

Example:

```javascript
async getJobStats() {
  try {
    const response = await api.get('/jobs/stats');
    return response.data.data;
  } catch (error) {
    throw error;
  }
}
```

## 🔒 Security

- JWT tokens expire after 24 hours
- Protected routes require authentication
- Role-based access control
- Automatic logout on token expiration
- XSS protection with React's built-in escaping

## 📊 Performance

- Code splitting with React.lazy (can be added)
- Optimized images
- Minimal bundle size
- Fast page loads
- Smooth animations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use for learning or commercial projects

## 🎓 Learning Resources

- React Docs: https://react.dev
- React Router: https://reactrouter.com
- Axios: https://axios-http.com

## 📞 Support

For issues or questions:
- Check backend API is running
- Review browser console for errors
- Check network tab for API responses

---

**Built with ❤️ using React**

Perfect for showcasing in your portfolio or internship applications!
