export interface Video {
  _id: string;
  title: string;
  description?: string;
  videoType: 'shorts' | 'fulllength';
  category: string;
  videoUrl: string;
  streamUrl?: string;
  thumbnailUrl?: string;
  uploadedAt: string;
  likes: number;
  dislikes: number;
}

export interface User {
  _id: string;
  email: string;
  name?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name: string;
}

export interface ApiResponse<T> {
  msg?: string;
  message?: string;
  data?: T;
  error?: string;
}

export interface VideosResponse {
  videos: Video[];
}
