import axios from 'axios';

const BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? `http://${window.location.hostname}:5000/api/v1`
    : 'http://localhost:5000/api/v1');

export const refreshClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
