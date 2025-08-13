"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tutorRouter = void 0;
const express_1 = require("express");
const deepseek_1 = require("../services/deepseek");
exports.tutorRouter = (0, express_1.Router)();
// POST /api/tutor/chat
// Body: { message: string, context?: string }
exports.tutorRouter.post('/chat', async (req, res) => {
    try {
        const { message, context } = req.body;
        if (!message)
            return res.status(400).json({ error: 'message is required' });
        const apiKey = process.env.DEEPSEEK_API_KEY;
        const prompt = `${context ? `Context: ${context}\n` : ''}User: ${message}\nAssistant:`;
        if (!apiKey) {
            const mock = `Mock Tutor: I received your message: "${message}". Here is a helpful explanation and a study tip. ✅`;
            return res.setHeader('X-Mock', 'true').json({ reply: mock });
        }
        const completion = await (0, deepseek_1.deepseekComplete)(prompt, apiKey);
        return res.json({ reply: completion });
    }
    catch (err) {
        console.error('tutor.chat error', err?.message);
        return res.status(500).json({ error: 'Tutor chat failed', detail: err?.message || String(err) });
    }
});
//# sourceMappingURL=tutor.js.map