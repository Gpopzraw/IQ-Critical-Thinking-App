import db from '../lib/db';

export interface User {
  id: string;
  email: string;
  created_at: Date;
  updated_at: Date;
  subscription_status: 'active' | 'canceled' | 'expired';
  subscription_end_date?: Date;
}

export async function createUser(email: string): Promise<User> {
  const result = await db.query(
    `INSERT INTO users (email, subscription_status) 
     VALUES ($1, 'expired') 
     RETURNING *`,
    [email]
  );
  return result.rows[0];
}

export async function getUserById(id: string): Promise<User | null> {
  const result = await db.query('SELECT * FROM users WHERE id = $1', [id]);
  return result.rows[0] || null;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const result = await db.query('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0] || null;
}

export async function updateSubscription(
  userId: string, 
  status: User['subscription_status'],
  endDate?: Date
): Promise<User> {
  const result = await db.query(
    `UPDATE users 
     SET subscription_status = $1, 
         subscription_end_date = $2,
         updated_at = NOW()
     WHERE id = $3
     RETURNING *`,
    [status, endDate, userId]
  );
  return result.rows[0];
}
