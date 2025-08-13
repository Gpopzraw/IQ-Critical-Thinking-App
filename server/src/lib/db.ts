import { Pool } from 'pg';
import { env } from './env';

// Supabase PostgreSQL connection
const pool = new Pool({
  host: 'db.IQ-CriticalThinking-App.supabase.co',
  port: 5432,
  database: 'postgres',
  user: 'postgres',
  password: env.VITE_SUPABASE_ANON_KEY,
  ssl: { rejectUnauthorized: false },
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const db = {
  query: async <T = any>(text: string, params?: any[]) => {
    const start = Date.now();
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: res.rowCount });
    return res as { rows: T[]; rowCount: number };
  },
  getClient: async () => {
    const client = await pool.connect();
    return client;
  }
};

export default db;
