"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deepseekComplete = deepseekComplete;
const axios_1 = __importDefault(require("axios"));
const BASE_URL = 'https://api.deepseek.com';
async function deepseekComplete(prompt, apiKey) {
    const url = `${BASE_URL}/chat/completions`;
    const headers = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
    };
    const body = {
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
    };
    const { data } = await axios_1.default.post(url, body, { headers });
    // OpenAI-like response shape
    const content = data?.choices?.[0]?.message?.content ?? '';
    return content;
}
//# sourceMappingURL=deepseek.js.map