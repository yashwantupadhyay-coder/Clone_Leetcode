import axios from "axios";

const axiosClient = axios.create({
  baseURL: 'https://clone-leetcode-backend.onrender.com',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ✅ Interceptor: har request ke sath token automatically bhejna
axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosClient;

