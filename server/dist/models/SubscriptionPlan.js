"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActivePlans = getActivePlans;
exports.getPlanById = getPlanById;
exports.createPlan = createPlan;
const db_1 = __importDefault(require("../lib/db"));
async function getActivePlans() {
    const result = await db_1.default.query(`SELECT * FROM subscription_plans WHERE is_active = true ORDER BY price_ngn ASC`);
    return result.rows;
}
async function getPlanById(id) {
    const result = await db_1.default.query(`SELECT * FROM subscription_plans WHERE id = $1 AND is_active = true`, [id]);
    return result.rows[0] || null;
}
async function createPlan(name, description, priceNgn, durationDays, features) {
    const result = await db_1.default.query(`INSERT INTO subscription_plans 
     (name, description, price_ngn, duration_days, features)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`, [name, description, priceNgn, durationDays, features]);
    return result.rows[0];
}
//# sourceMappingURL=SubscriptionPlan.js.map