import axios, {AxiosInstance} from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  LoginCredentials,
  RegisterCredentials,
  Video,
  VideosResponse,
} from '../types';

// Production backend URL
const API_BASE_URL = 'https://stream-videos.vercel.app';

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(
  async config => {
    const token = await AsyncStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

// Auth API
export const authAPI = {
  login: async (credentials: LoginCredentials) => {
    const response = await api.post('/api/login', credentials);
    return response.data;
  },

  register: async (credentials: RegisterCredentials) => {
    const response = await api.post('/api/register', credentials);
    return response.data;
  },

  signout: async () => {
    const response = await api.post('/api/signout');
    await AsyncStorage.removeItem('authToken');
    return response.data;
  },

  getUser: async () => {
    const response = await api.get('/api/user');
    return response.data;
  },
};

// Videos API
export const videosAPI = {
  getAll: async (params: {
    videoType?: 'shorts' | 'fulllength';
    page?: number;
    limit?: number;
    category?: string;
  }) => {
    const response = await api.get<VideosResponse>('/api/videos', {params});
    return response.data;
  },

  getById: async (id: string) => {
    const response = await api.get<{video: Video}>(`/api/videos/${id}`);
    return response.data;
  },

  react: async (id: string, action: 'like' | 'dislike') => {
    const response = await api.patch(`/api/videos/${id}`, {action});
    return response.data;
  },
};

export default api;
