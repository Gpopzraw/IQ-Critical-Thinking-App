import axios from 'axios';
import { getToken } from './auth';

const API_BASE = import.meta.env.VITE_API_BASE || '/api';
const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
    ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {})
  }
});

export type InitPaymentParams = {
  email: string;
  amountNgn: number; // NGN amount
  reference?: string;
  metadata?: Record<string, any>;
};

export async function initPayment(params: InitPaymentParams): Promise<{
  authorization_url: string;
  reference: string;
}> {
  const { data } = await api.post('/payments/init', params);
  if (!data?.authorization_url) throw new Error('Failed to initialize payment');
  return { authorization_url: data.authorization_url, reference: data.reference };
}

export async function verifyPayment(reference: string) {
  const { data } = await api.get('/payments/verify', { params: { reference } });
  return data;
}
