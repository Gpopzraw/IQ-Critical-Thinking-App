"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.paymentsRouter = void 0;
exports.paymentsWebhookHandler = paymentsWebhookHandler;
const express_1 = __importDefault(require("express"));
const paystack_1 = require("../services/paystack");
const env_1 = require("../lib/env");
const Payment_1 = require("../models/Payment");
const User_1 = require("../models/User");
const SubscriptionPlan_1 = require("../models/SubscriptionPlan");
const logger_1 = __importDefault(require("../lib/logger"));
exports.paymentsRouter = express_1.default.Router();
// POST /api/payments/init
exports.paymentsRouter.post('/init', async (req, res) => {
    try {
        const { email, amountNgn, reference, metadata, planId } = req.body || {};
        if (!email || !amountNgn || !planId) {
            return res.status(400).json({ error: 'email, amountNgn and planId are required' });
        }
        // Verify plan exists and matches amount
        const plan = await (0, SubscriptionPlan_1.getPlanById)(planId);
        if (!plan)
            return res.status(404).json({ error: 'Subscription plan not found' });
        if (Math.round(plan.price_ngn * 100) !== Math.round(Number(amountNgn) * 100)) {
            return res.status(400).json({ error: 'Amount does not match plan price' });
        }
        const amountKobo = Math.round(Number(amountNgn) * 100);
        // Create payment record
        const payment = await (0, Payment_1.createPayment)(email, amountKobo, 'NGN', reference || `pay-${Date.now()}`, { ...metadata, planId });
        if (env_1.env.DEMO_MODE || !env_1.env.PAYSTACK_SECRET_KEY) {
            const authUrl = `${env_1.env.PAYSTACK_CALLBACK_URL || 'http://localhost:5173/payment/result'}?reference=${encodeURIComponent(payment.reference)}&status=success`;
            return res.setHeader('X-Mock', 'true').json({
                status: true,
                message: 'Mocked init success',
                authorization_url: authUrl,
                access_code: 'MOCK-ACCESS',
                reference: payment.reference,
            });
        }
        const data = await (0, paystack_1.initTransaction)({
            email,
            amountKobo,
            reference: payment.reference,
            metadata
        });
        return res.json({
            status: data?.status,
            message: data?.message,
            authorization_url: data?.data?.authorization_url,
            access_code: data?.data?.access_code,
            reference: data?.data?.reference,
        });
    }
    catch (err) {
        logger_1.default.error('Paystack init error', {
            error: err?.response?.data || err?.message,
            email: req.body?.email,
            amount: req.body?.amountNgn,
            planId: req.body?.planId
        });
        return res.status(500).json({
            error: 'Failed to initialize payment',
            reference: req.body?.reference
        });
    }
});
// GET /api/payments/verify?reference=...
exports.paymentsRouter.get('/verify', async (req, res) => {
    try {
        const reference = String(req.query.reference || '');
        if (!reference)
            return res.status(400).json({ error: 'reference is required' });
        const payment = await (0, Payment_1.getPaymentByReference)(reference);
        if (!payment)
            return res.status(404).json({ error: 'Payment not found' });
        if (env_1.env.DEMO_MODE || !env_1.env.PAYSTACK_SECRET_KEY) {
            await (0, Payment_1.updatePaymentStatus)(reference, 'success');
            return res.setHeader('X-Mock', 'true').json({
                status: true,
                data: { status: 'success', reference }
            });
        }
        const data = await (0, paystack_1.verifyTransaction)(reference);
        await (0, Payment_1.updatePaymentStatus)(reference, data.data.status === 'success' ? 'success' : 'failed', data.data.reference);
        // Fulfill subscription if payment succeeded
        if (data.data.status === 'success') {
            const user = await (0, User_1.getUserByEmail)(payment.user_id); // Using email as user_id
            if (user) {
                const payment = await (0, Payment_1.getPaymentByReference)(reference);
                if (payment?.metadata?.planId) {
                    const plan = await (0, SubscriptionPlan_1.getPlanById)(payment.metadata.planId);
                    if (plan) {
                        const endDate = new Date();
                        endDate.setDate(endDate.getDate() + plan.duration_days);
                        await (0, User_1.updateSubscription)(user.id, 'active', endDate);
                    }
                }
            }
        }
        return res.json(data);
    }
    catch (err) {
        logger_1.default.error('Paystack verify error', {
            error: err?.response?.data || err?.message,
            reference: req.query.reference
        });
        return res.status(500).json({
            error: 'Failed to verify payment',
            reference: req.query.reference
        });
    }
});
// Webhook handler (must be mounted with express.raw in index.ts before json middleware)
async function paymentsWebhookHandler(req, res) {
    try {
        const signature = req.header('x-paystack-signature');
        const raw = req.body;
        if (!(0, paystack_1.verifyPaystackSignature)(env_1.env.PAYSTACK_SECRET_KEY, raw, signature)) {
            return res.status(401).send('invalid signature');
        }
        const event = JSON.parse(raw.toString());
        const reference = event.data?.reference;
        if (reference) {
            // Update payment status from webhook (more reliable than client-side verification)
            await (0, Payment_1.updatePaymentStatus)(reference, event.event === 'charge.success' ? 'success' : 'failed', reference);
            // Fulfill subscription if payment succeeded
            if (event.event === 'charge.success') {
                const payment = await (0, Payment_1.getPaymentByReference)(reference);
                if (payment) {
                    const user = await (0, User_1.getUserByEmail)(payment.user_id);
                    if (user) {
                        const payment = await (0, Payment_1.getPaymentByReference)(reference);
                        if (payment?.metadata?.planId) {
                            const plan = await (0, SubscriptionPlan_1.getPlanById)(payment.metadata.planId);
                            if (plan) {
                                const endDate = new Date();
                                endDate.setDate(endDate.getDate() + plan.duration_days);
                                await (0, User_1.updateSubscription)(user.id, 'active', endDate);
                            }
                        }
                    }
                }
            }
        }
        return res.sendStatus(200);
    }
    catch (err) {
        const error = err;
        const webhookEvent = event;
        logger_1.default.error('Paystack webhook error', {
            error: error.message,
            stack: error.stack,
            event: webhookEvent?.event,
            reference: webhookEvent?.data?.reference
        });
        return res.sendStatus(500);
    }
}
//# sourceMappingURL=payments.js.map