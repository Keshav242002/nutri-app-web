import axios from 'axios';
import { API_BASE_URL } from '../config/env';
import { auth } from './firebase';
import { AppError } from '../utils/AppError';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Auth interceptor — attach Firebase ID token to every request.
apiClient.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Error interceptor — map failures to AppError, retry once on 401 with a refreshed token.
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;
    const originalConfig = error.config;

    if (status === 401 && auth.currentUser && !originalConfig._retried) {
      originalConfig._retried = true;
      try {
        const freshToken = await auth.currentUser.getIdToken(true);
        originalConfig.headers.Authorization = `Bearer ${freshToken}`;
        return await axios.request(originalConfig);
      } catch {
        return Promise.reject(AppError.fromAxiosError(error));
      }
    }

    return Promise.reject(AppError.fromAxiosError(error));
  }
);

export default apiClient;
