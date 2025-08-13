import db from '../lib/db';

export interface Payment {
  id: string;
  user_id: string;
  amount: number;
  currency: string;
  reference: string;
  status: 'pending' | 'success' | 'failed';
  paystack_reference?: string;
  metadata?: Record<string, any>;
  created_at: Date;
  updated_at: Date;
}

export async function createPayment(
  userId: string,
  amount: number,
  currency: string,
  reference: string,
  metadata?: Record<string, any>
): Promise<Payment> {
  const result = await db.query(
    `INSERT INTO payments 
     (user_id, amount, currency, reference, status, metadata)
     VALUES ($1, $2, $3, $4, 'pending', $5)
     RETURNING *`,
    [userId, amount, currency, reference, metadata]
  );
  return result.rows[0];
}

export async function updatePaymentStatus(
  reference: string,
  status: Payment['status'],
  paystackReference?: string
): Promise<Payment> {
  const result = await db.query(
    `UPDATE payments 
     SET status = $1,
         paystack_reference = $2,
         updated_at = NOW()
     WHERE reference = $3
     RETURNING *`,
    [status, paystackReference, reference]
  );
  return result.rows[0];
}

export async function getPaymentByReference(reference: string): Promise<Payment | null> {
  const result = await db.query('SELECT * FROM payments WHERE reference = $1', [reference]);
  return result.rows[0] || null;
}
