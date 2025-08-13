import { Router } from 'express';
import { deepseekComplete } from '../services/deepseek';

export const aiRouter = Router();

aiRouter.post('/complete', async (req, res) => {
  try {
    const { prompt } = req.body as { prompt?: string };
    if (!prompt) return res.status(400).json({ error: 'prompt is required' });

    const apiKey = process.env.DEEPSEEK_API_KEY;
    if (!apiKey) {
      // Mocked response for demos without keys
      const mock = `Mock AI response: Here is a sample critical thinking puzzle based on your prompt "${prompt.slice(0, 60)}..."\n\n1) Observe the pattern\n2) Form a hypothesis\n3) Test and explain.`;
      return res.setHeader('X-Mock', 'true').json({ completion: mock });
    }

    const completion = await deepseekComplete(prompt, apiKey);
    res.json({ completion });
  } catch (err: any) {
    res.status(500).json({ error: 'AI request failed', detail: err?.message || String(err) });
  }
});
