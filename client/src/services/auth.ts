import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData extends LoginData {
  name: string;
}

export const login = async (data: LoginData) => {
  try {
    const response = await axios.post(`${API_BASE}/auth/login`, data);
    return response.data;
  } catch (error) {
    console.error('Login failed:', error);
    throw error;
  }
};

export const register = async (data: RegisterData) => {
  try {
    const response = await axios.post(`${API_BASE}/auth/register`, data);
    return response.data;
  } catch (error) {
    console.error('Registration failed:', error);
    throw error;
  }
};

export const logout = () => {
  localStorage.removeItem('token');
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const setToken = (token: string) => {
  localStorage.setItem('token', token);
};
