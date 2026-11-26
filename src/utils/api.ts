import axios from 'axios';
import { getToken } from './auth';

const baseURL = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');
const PUBLIC_AUTH_PATHS = ['/auth/login', '/auth/register'];

export const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  const url = config.url ?? '';
  const isPublicAuthRequest = PUBLIC_AUTH_PATHS.some((path) => url.startsWith(path));

  if (!isPublicAuthRequest) {
    const token = getToken();
    if (token && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }

  return config;
});
