"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiRouter = void 0;
const express_1 = require("express");
const deepseek_1 = require("../services/deepseek");
exports.aiRouter = (0, express_1.Router)();
exports.aiRouter.post('/complete', async (req, res) => {
    try {
        const { prompt } = req.body;
        if (!prompt)
            return res.status(400).json({ error: 'prompt is required' });
        const apiKey = process.env.DEEPSEEK_API_KEY;
        if (!apiKey) {
            // Mocked response for demos without keys
            const mock = `Mock AI response: Here is a sample critical thinking puzzle based on your prompt "${prompt.slice(0, 60)}..."\n\n1) Observe the pattern\n2) Form a hypothesis\n3) Test and explain.`;
            return res.setHeader('X-Mock', 'true').json({ completion: mock });
        }
        const completion = await (0, deepseek_1.deepseekComplete)(prompt, apiKey);
        res.json({ completion });
    }
    catch (err) {
        res.status(500).json({ error: 'AI request failed', detail: err?.message || String(err) });
    }
});
//# sourceMappingURL=ai.js.map