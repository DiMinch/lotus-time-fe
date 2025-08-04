import axios from 'axios';

const axiosLotus = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

axiosLotus.interceptors.request.use(
  (config) => {
    if (config.url === '/api/auth/login') {
      config.headers['Content-Type'] = 'application/x-www-form-urlencoded';
    }
    console.log('Request:', {
      url: config.url,
      method: config.method,
      headers: config.headers,
      data: config.data,
    });
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  } 
);

axiosLotus.interceptors.response.use(
  response => {
    console.log('Response:', response.data);
    return response;
  },
  error => {
    console.error('Error:', error.response?.data || error);
    const message = error?.response?.data?.detail || 'Đã xảy ra lỗi không xác định.';
    return Promise.reject(new Error(message));
  }
);
export default axiosLotus;