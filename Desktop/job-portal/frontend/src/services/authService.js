import api from './api';
import {jwtDecode} from 'jwt-decode';

class AuthService {
  async login(email, password) {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.success) {
      const { token, userId, email: userEmail, roles } = response.data.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ userId, email: userEmail, roles }));
      return response.data.data;
    }
    throw new Error(response.data.message);
  }

  async register(userData) {
    const response = await api.post('/auth/register', userData);
    if (response.data.success) {
      const { token, userId, email, roles } = response.data.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify({ userId, email, roles }));
      return response.data.data;
    }
    throw new Error(response.data.message);
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }

  getToken() {
    return localStorage.getItem('token');
  }

  isAuthenticated() {
    const token = this.getToken();
    if (!token) return false;

    try {
      const decoded = jwtDecode(token);
      return decoded.exp * 1000 > Date.now();
    } catch (error) {
      return false;
    }
  }

  hasRole(role) {
    const user = this.getCurrentUser();
    return user?.roles?.includes(role);
  }

  isRecruiter() {
    return this.hasRole('ROLE_RECRUITER');
  }

  isCandidate() {
    return this.hasRole('ROLE_CANDIDATE');
  }

  isAdmin() {
    return this.hasRole('ROLE_ADMIN');
  }
}

export default new AuthService();
