"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.subscriptionPlansRouter = void 0;
const express_1 = __importDefault(require("express"));
const SubscriptionPlan_1 = require("../models/SubscriptionPlan");
exports.subscriptionPlansRouter = express_1.default.Router();
// GET /api/plans - Get all active subscription plans
exports.subscriptionPlansRouter.get('/', async (req, res) => {
    try {
        const plans = await (0, SubscriptionPlan_1.getActivePlans)();
        return res.json(plans);
    }
    catch (err) {
        console.error('Failed to get subscription plans', err);
        return res.status(500).json({ error: 'Failed to get subscription plans' });
    }
});
// GET /api/plans/:id - Get specific subscription plan
exports.subscriptionPlansRouter.get('/:id', async (req, res) => {
    try {
        const plan = await (0, SubscriptionPlan_1.getPlanById)(req.params.id);
        if (!plan)
            return res.status(404).json({ error: 'Plan not found' });
        return res.json(plan);
    }
    catch (err) {
        console.error('Failed to get subscription plan', err);
        return res.status(500).json({ error: 'Failed to get subscription plan' });
    }
});
//# sourceMappingURL=subscriptionPlans.js.map