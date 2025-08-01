import axios from 'axios';

const axiosLotus = axios.create({
  baseURL: 'http://your-backend-api-url/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosLotus;