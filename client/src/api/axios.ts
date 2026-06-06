import axios from 'axios';

export const TOKEN_KEY = 'teachteam.token';

export const api = axios.create({
  baseURL: 'http://localhost:4001/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
