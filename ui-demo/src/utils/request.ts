import axios from 'axios';

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Set your API base URL here
  timeout: 10000, // Set a timeout for requests
});

// Request interceptor
request.interceptors.request.use(
  (config) => {
    // You can add custom headers or modify the request config here
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
request.interceptors.response.use(
  (response) => {
    // Handle the response data here
    return response.data;
  },
  (error) => {
    // Handle errors here
    return Promise.reject(error);
  }
);

export default request;