import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import JobDetails from './pages/JobDetails';
import RecruiterDashboard from './pages/RecruiterDashboard';
import CandidateDashboard from './pages/CandidateDashboard';
import AdminDashboard from './pages/AdminDashboard';
import MyApplications from './pages/MyApplications';
import MyJobs from './pages/MyJobs';
import CreateJob from './pages/CreateJob';

import authService from './services/authService';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <ToastContainer position="top-right" autoClose={3000} />
        
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route 
            path="/login" 
            element={authService.isAuthenticated() ? <Navigate to="/dashboard" /> : <Login />} 
          />
          <Route 
            path="/register" 
            element={authService.isAuthenticated() ? <Navigate to="/dashboard" /> : <Register />} 
          />

          {/* Protected Routes - Recruiter */}
          <Route 
            path="/dashboard" 
            element={
              <PrivateRoute>
                {authService.isRecruiter() && <RecruiterDashboard />}
                {authService.isCandidate() && <CandidateDashboard />}
                {authService.isAdmin() && <AdminDashboard />}
              </PrivateRoute>
            } 
          />
          <Route 
            path="/my-jobs" 
            element={
              <PrivateRoute>
                <MyJobs />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/create-job" 
            element={
              <PrivateRoute>
                <CreateJob />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/edit-job/:id" 
            element={
              <PrivateRoute>
                <CreateJob />
              </PrivateRoute>
            } 
          />

          {/* Protected Routes - Candidate */}
          <Route 
            path="/my-applications" 
            element={
              <PrivateRoute>
                <MyApplications />
              </PrivateRoute>
            } 
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
