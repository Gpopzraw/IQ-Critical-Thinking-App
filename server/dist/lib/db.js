"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
const pg_1 = require("pg");
const env_1 = require("./env");
// Supabase PostgreSQL connection
const pool = new pg_1.Pool({
    host: 'db.IQ-CriticalThinking-App.supabase.co',
    port: 5432,
    database: 'postgres',
    user: 'postgres',
    password: env_1.env.VITE_SUPABASE_ANON_KEY,
    ssl: { rejectUnauthorized: false },
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});
exports.db = {
    query: async (text, params) => {
        const start = Date.now();
        const res = await pool.query(text, params);
        const duration = Date.now() - start;
        console.log('Executed query', { text, duration, rows: res.rowCount });
        return res;
    },
    getClient: async () => {
        const client = await pool.connect();
        return client;
    }
};
exports.default = exports.db;
//# sourceMappingURL=db.js.map