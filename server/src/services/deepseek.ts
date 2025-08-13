import axios from 'axios';

const BASE_URL = 'https://api.deepseek.com';

export async function deepseekComplete(prompt: string, apiKey: string) {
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

  const { data } = await axios.post(url, body, { headers });
  // OpenAI-like response shape
  const content = data?.choices?.[0]?.message?.content ?? '';
  return content as string;
}
