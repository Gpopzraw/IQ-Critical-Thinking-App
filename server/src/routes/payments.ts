import express, { Request, Response } from 'express';
import { initTransaction, verifyTransaction, verifyPaystackSignature } from '../services/paystack';
import { env } from '../lib/env';
import { createPayment, updatePaymentStatus, getPaymentByReference } from '../models/Payment';
import { getUserByEmail, updateSubscription } from '../models/User';
import { getPlanById } from '../models/SubscriptionPlan';
import logger from '../lib/logger';

export const paymentsRouter = express.Router();

// POST /api/payments/init
paymentsRouter.post('/init', async (req: Request, res: Response) => {
  try {
    const { email, amountNgn, reference, metadata, planId } = req.body || {};
    if (!email || !amountNgn || !planId) {
      return res.status(400).json({ error: 'email, amountNgn and planId are required' });
    }
    
    // Verify plan exists and matches amount
    const plan = await getPlanById(planId);
    if (!plan) return res.status(404).json({ error: 'Subscription plan not found' });
    if (Math.round(plan.price_ngn * 100) !== Math.round(Number(amountNgn) * 100)) {
      return res.status(400).json({ error: 'Amount does not match plan price' });
    }
    const amountKobo = Math.round(Number(amountNgn) * 100);
    
    // Create payment record
    const payment = await createPayment(
      email,
      amountKobo,
      'NGN',
      reference || `pay-${Date.now()}`,
      { ...metadata, planId }
    );

    if (env.DEMO_MODE || !env.PAYSTACK_SECRET_KEY) {
      const authUrl = `${env.PAYSTACK_CALLBACK_URL || 'http://localhost:5173/payment/result'}?reference=${encodeURIComponent(payment.reference)}&status=success`;
      return res.setHeader('X-Mock', 'true').json({
        status: true,
        message: 'Mocked init success',
        authorization_url: authUrl,
        access_code: 'MOCK-ACCESS',
        reference: payment.reference,
      });
    }
    const data = await initTransaction({ 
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
  } catch (err: any) {
    logger.error('Paystack init error', {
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
paymentsRouter.get('/verify', async (req: Request, res: Response) => {
  try {
    const reference = String(req.query.reference || '');
    if (!reference) return res.status(400).json({ error: 'reference is required' });
    
    const payment = await getPaymentByReference(reference);
    if (!payment) return res.status(404).json({ error: 'Payment not found' });

    if (env.DEMO_MODE || !env.PAYSTACK_SECRET_KEY) {
      await updatePaymentStatus(reference, 'success');
      return res.setHeader('X-Mock', 'true').json({ 
        status: true, 
        data: { status: 'success', reference } 
      });
    }
    
    const data = await verifyTransaction(reference);
    await updatePaymentStatus(reference, data.data.status === 'success' ? 'success' : 'failed', data.data.reference);
    
    // Fulfill subscription if payment succeeded
    if (data.data.status === 'success') {
      const user = await getUserByEmail(payment.user_id); // Using email as user_id
      if (user) {
        const payment = await getPaymentByReference(reference);
        if (payment?.metadata?.planId) {
          const plan = await getPlanById(payment.metadata.planId);
          if (plan) {
            const endDate = new Date();
            endDate.setDate(endDate.getDate() + plan.duration_days);
            await updateSubscription(user.id, 'active', endDate);
          }
        }
      }
    }
    return res.json(data);
  } catch (err: any) {
    logger.error('Paystack verify error', {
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
export async function paymentsWebhookHandler(req: Request, res: Response) {
  try {
    const signature = req.header('x-paystack-signature');
    const raw = (req as any).body as Buffer;
    if (!verifyPaystackSignature(env.PAYSTACK_SECRET_KEY, raw, signature)) {
      return res.status(401).send('invalid signature');
    }
    const event = JSON.parse(raw.toString());
    const reference = event.data?.reference;
    
    if (reference) {
      // Update payment status from webhook (more reliable than client-side verification)
      await updatePaymentStatus(
        reference,
        event.event === 'charge.success' ? 'success' : 'failed',
        reference
      );

      // Fulfill subscription if payment succeeded
      if (event.event === 'charge.success') {
        const payment = await getPaymentByReference(reference);
        if (payment) {
          const user = await getUserByEmail(payment.user_id);
          if (user) {
            const payment = await getPaymentByReference(reference);
            if (payment?.metadata?.planId) {
              const plan = await getPlanById(payment.metadata.planId);
              if (plan) {
                const endDate = new Date();
                endDate.setDate(endDate.getDate() + plan.duration_days);
                await updateSubscription(user.id, 'active', endDate);
              }
            }
          }
        }
      }
    }
    return res.sendStatus(200);
  } catch (err: unknown) {
    const error = err as Error;
    const webhookEvent = event as {event?: string; data?: {reference?: string}};
    logger.error('Paystack webhook error', {
      error: error.message,
      stack: error.stack,
      event: webhookEvent?.event,
      reference: webhookEvent?.data?.reference
    });
    return res.sendStatus(500);
  }
}
