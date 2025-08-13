import db from '../lib/db';

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price_ngn: number;
  duration_days: number;
  features: string[];
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export async function getActivePlans(): Promise<SubscriptionPlan[]> {
  const result = await db.query(
    `SELECT * FROM subscription_plans WHERE is_active = true ORDER BY price_ngn ASC`
  );
  return result.rows;
}

export async function getPlanById(id: string): Promise<SubscriptionPlan | null> {
  const result = await db.query(
    `SELECT * FROM subscription_plans WHERE id = $1 AND is_active = true`,
    [id]
  );
  return result.rows[0] || null;
}

export async function createPlan(
  name: string,
  description: string,
  priceNgn: number,
  durationDays: number,
  features: string[]
): Promise<SubscriptionPlan> {
  const result = await db.query(
    `INSERT INTO subscription_plans 
     (name, description, price_ngn, duration_days, features)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [name, description, priceNgn, durationDays, features]
  );
  return result.rows[0];
}
