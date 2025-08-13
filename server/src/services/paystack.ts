import axios from 'axios';
import crypto from 'crypto';
import { env } from '../lib/env';

const paystack = axios.create({
  baseURL: env.PAYSTACK_BASE_URL,
  headers: {
    Authorization: `Bearer ${env.PAYSTACK_SECRET_KEY}`,
    'Content-Type': 'application/json',
  },
});

export async function initTransaction(params: {
  email: string;
  amountKobo: number; // amount in kobo
  reference?: string;
  currency?: string; // default NGN
  callback_url?: string;
  metadata?: Record<string, any>;
}) {
  const payload = {
    email: params.email,
    amount: params.amountKobo,
    reference: params.reference,
    currency: params.currency || 'NGN',
    callback_url: params.callback_url || env.PAYSTACK_CALLBACK_URL || undefined,
    metadata: params.metadata || undefined,
  };
  const { data } = await paystack.post('/transaction/initialize', payload);
  return data;
}

export async function verifyTransaction(reference: string) {
  const { data } = await paystack.get(`/transaction/verify/${reference}`);
  return data;
}

export function verifyPaystackSignature(secret: string, rawBody: Buffer, signature?: string): boolean {
  if (!signature) return false;
  const hash = crypto.createHmac('sha512', secret).update(rawBody).digest('hex');
  return hash === signature;
}
