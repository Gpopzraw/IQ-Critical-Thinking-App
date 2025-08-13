"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
exports.getUserById = getUserById;
exports.getUserByEmail = getUserByEmail;
exports.updateSubscription = updateSubscription;
const db_1 = __importDefault(require("../lib/db"));
async function createUser(email) {
    const result = await db_1.default.query(`INSERT INTO users (email, subscription_status) 
     VALUES ($1, 'expired') 
     RETURNING *`, [email]);
    return result.rows[0];
}
async function getUserById(id) {
    const result = await db_1.default.query('SELECT * FROM users WHERE id = $1', [id]);
    return result.rows[0] || null;
}
async function getUserByEmail(email) {
    const result = await db_1.default.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
}
async function updateSubscription(userId, status, endDate) {
    const result = await db_1.default.query(`UPDATE users 
     SET subscription_status = $1, 
         subscription_end_date = $2,
         updated_at = NOW()
     WHERE id = $3
     RETURNING *`, [status, endDate, userId]);
    return result.rows[0];
}
//# sourceMappingURL=User.js.map