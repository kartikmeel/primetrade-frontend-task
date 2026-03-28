import axios from 'axios';

// This tells Axios exactly where your backend lives
const API = axios.create({
  baseURL: 'http://localhost:5000/api', 
});

// This is the magic security guard! 
// It automatically attaches your JWT token to every single request so you don't have to do it manually.
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;