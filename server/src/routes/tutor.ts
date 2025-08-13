import { Router } from 'express';
import { deepseekComplete } from '../services/deepseek';

export const tutorRouter = Router();

// POST /api/tutor/chat
// Body: { message: string, context?: string }
tutorRouter.post('/chat', async (req, res) => {
  try {
    const { message, context } = req.body as { message?: string; context?: string };
    if (!message) return res.status(400).json({ error: 'message is required' });

    const apiKey = process.env.DEEPSEEK_API_KEY;
    const prompt = `${context ? `Context: ${context}\n` : ''}User: ${message}\nAssistant:`;

    if (!apiKey) {
      const mock = `Mock Tutor: I received your message: "${message}". Here is a helpful explanation and a study tip. ✅`;
      return res.setHeader('X-Mock', 'true').json({ reply: mock });
    }

    const completion = await deepseekComplete(prompt, apiKey);
    return res.json({ reply: completion });
  } catch (err: any) {
    console.error('tutor.chat error', err?.message);
    return res.status(500).json({ error: 'Tutor chat failed', detail: err?.message || String(err) });
  }
});
