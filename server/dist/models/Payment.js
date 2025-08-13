"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPayment = createPayment;
exports.updatePaymentStatus = updatePaymentStatus;
exports.getPaymentByReference = getPaymentByReference;
const db_1 = __importDefault(require("../lib/db"));
async function createPayment(userId, amount, currency, reference, metadata) {
    const result = await db_1.default.query(`INSERT INTO payments 
     (user_id, amount, currency, reference, status, metadata)
     VALUES ($1, $2, $3, $4, 'pending', $5)
     RETURNING *`, [userId, amount, currency, reference, metadata]);
    return result.rows[0];
}
async function updatePaymentStatus(reference, status, paystackReference) {
    const result = await db_1.default.query(`UPDATE payments 
     SET status = $1,
         paystack_reference = $2,
         updated_at = NOW()
     WHERE reference = $3
     RETURNING *`, [status, paystackReference, reference]);
    return result.rows[0];
}
async function getPaymentByReference(reference) {
    const result = await db_1.default.query('SELECT * FROM payments WHERE reference = $1', [reference]);
    return result.rows[0] || null;
}
//# sourceMappingURL=Payment.js.map