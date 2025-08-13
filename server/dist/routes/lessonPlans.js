"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lessonPlansRouter = void 0;
const express_1 = require("express");
const deepseek_1 = require("../services/deepseek");
exports.lessonPlansRouter = (0, express_1.Router)();
// POST /api/lesson-plans/generate
// Body: { topic: string, level?: string, exam?: 'WAEC' | 'NECO' | 'JAMB' }
exports.lessonPlansRouter.post('/generate', async (req, res) => {
    try {
        const { topic, level = 'SS3', exam = 'WAEC' } = req.body;
        if (!topic)
            return res.status(400).json({ error: 'topic is required' });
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
        const completion = await (0, deepseek_1.deepseekComplete)(prompt, apiKey);
        return res.json({ planText: completion });
    }
    catch (err) {
        console.error('lesson-plans.generate error', err?.message);
        return res.status(500).json({ error: 'Lesson plan generation failed', detail: err?.message || String(err) });
    }
});
//# sourceMappingURL=lessonPlans.js.map