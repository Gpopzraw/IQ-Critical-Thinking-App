"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initTransaction = initTransaction;
exports.verifyTransaction = verifyTransaction;
exports.verifyPaystackSignature = verifyPaystackSignature;
const axios_1 = __importDefault(require("axios"));
const crypto_1 = __importDefault(require("crypto"));
const env_1 = require("../lib/env");
const paystack = axios_1.default.create({
    baseURL: env_1.env.PAYSTACK_BASE_URL,
    headers: {
        Authorization: `Bearer ${env_1.env.PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
    },
});
async function initTransaction(params) {
    const payload = {
        email: params.email,
        amount: params.amountKobo,
        reference: params.reference,
        currency: params.currency || 'NGN',
        callback_url: params.callback_url || env_1.env.PAYSTACK_CALLBACK_URL || undefined,
        metadata: params.metadata || undefined,
    };
    const { data } = await paystack.post('/transaction/initialize', payload);
    return data;
}
async function verifyTransaction(reference) {
    const { data } = await paystack.get(`/transaction/verify/${reference}`);
    return data;
}
function verifyPaystackSignature(secret, rawBody, signature) {
    if (!signature)
        return false;
    const hash = crypto_1.default.createHmac('sha512', secret).update(rawBody).digest('hex');
    return hash === signature;
}
//# sourceMappingURL=paystack.js.map