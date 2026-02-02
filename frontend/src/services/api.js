import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // Handle specific error codes
      switch (error.response.status) {
        case 401:
          // Unauthorized - clear token and redirect to login
          localStorage.removeItem('token');
          break;
        case 403:
          console.error('Access forbidden');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 500:
          console.error('Server error');
          break;
        default:
          console.error('API error:', error.response.data);
      }
    }
    return Promise.reject(error);
  }
);

// Contact form submission
export const submitContactForm = async (data) => {
  return api.post('/contact', data);
};

// Calculator calculation request
export const calculateRepair = async (calculationData) => {
  return api.post('/calculator/calculate', calculationData);
};

// Get portfolio items
export const getPortfolioItems = async (filters = {}) => {
  return api.get('/portfolio', { params: filters });
};

// Get specific portfolio item
export const getPortfolioItem = async (id) => {
  return api.get(`/portfolio/${id}`);
};

// Get repair types
export const getRepairTypes = async () => {
  return api.get('/repairs/types');
};

// Get services
export const getServices = async () => {
  return api.get('/services');
};

// Subscribe to newsletter
export const subscribeNewsletter = async (email) => {
  return api.post('/newsletter/subscribe', { email });
};

// Request consultation
export const requestConsultation = async (data) => {
  return api.post('/consultation', data);
};

// Upload file (for projects, estimates, etc.)
export const uploadFile = async (file, type = 'project') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);
  
  return api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};

// Get price list
export const getPriceList = async () => {
  return api.get('/prices');
};

// Get testimonials
export const getTestimonials = async () => {
  return api.get('/testimonials');
};

// Submit testimonial
export const submitTestimonial = async (data) => {
  return api.post('/testimonials', data);
};

export default api;
