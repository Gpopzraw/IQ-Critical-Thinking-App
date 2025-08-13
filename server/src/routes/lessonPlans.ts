import { Router } from 'express';
import { deepseekComplete } from '../services/deepseek';

export const lessonPlansRouter = Router();

// POST /api/lesson-plans/generate
// Body: { topic: string, level?: string, exam?: 'WAEC' | 'NECO' | 'JAMB' }
lessonPlansRouter.post('/generate', async (req, res) => {
  try {
    const { topic, level = 'SS3', exam = 'WAEC' } = req.body as { topic?: string; level?: string; exam?: string };
    if (!topic) return res.status(400).json({ error: 'topic is required' });

    const apiKey = process.env.DEEPSEEK_API_KEY;
    const prompt = `Generate a detailed ${exam} (${level}) lesson plan on the topic: ${topic}. Include objectives, prerequisites, outline with time estimates, activities, examples, and assessment questions.`;

    if (!apiKey) {
      const mock = {
        title: `${exam} ${level} Lesson Plan: ${topic}`,
        objectives: ['Understand key concepts', 'Apply to exam-style questions'],
        outline: [
          { section: 'Introduction', minutes: 10 },
          { section: 'Core Concepts', minutes: 25 },
          { section: 'Worked Examples', minutes: 20 },
          { section: 'Assessment', minutes: 15 },
        ],
        activities: ['Think-Pair-Share', 'Quiz'],
        assessment: ['3 short questions', '1 exam-style problem'],
      };
      return res.setHeader('X-Mock', 'true').json({ plan: mock });
    }

    const completion = await deepseekComplete(prompt, apiKey);
    return res.json({ planText: completion });
  } catch (err: any) {
    console.error('lesson-plans.generate error', err?.message);
    return res.status(500).json({ error: 'Lesson plan generation failed', detail: err?.message || String(err) });
  }
});
