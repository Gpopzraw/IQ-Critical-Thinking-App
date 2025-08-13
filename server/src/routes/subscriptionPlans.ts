import express, { Request, Response } from 'express';
import { getActivePlans, getPlanById } from '../models/SubscriptionPlan';

export const subscriptionPlansRouter = express.Router();

// GET /api/plans - Get all active subscription plans
subscriptionPlansRouter.get('/', async (req: Request, res: Response) => {
  try {
    const plans = await getActivePlans();
    return res.json(plans);
  } catch (err) {
    console.error('Failed to get subscription plans', err);
    return res.status(500).json({ error: 'Failed to get subscription plans' });
  }
});

// GET /api/plans/:id - Get specific subscription plan
subscriptionPlansRouter.get('/:id', async (req: Request, res: Response) => {
  try {
    const plan = await getPlanById(req.params.id);
    if (!plan) return res.status(404).json({ error: 'Plan not found' });
    return res.json(plan);
  } catch (err) {
    console.error('Failed to get subscription plan', err);
    return res.status(500).json({ error: 'Failed to get subscription plan' });
  }
});
