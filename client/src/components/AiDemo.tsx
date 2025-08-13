import React, { useState } from 'react';
import { aiComplete } from '@services/api';

export function AiDemo() {
  const [prompt, setPrompt] = useState('Suggest a 3-step logic puzzle for teenagers.');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onRun = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await aiComplete(prompt);
      setAnswer(res);
    } catch (e: any) {
      setError(e?.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card" style={{ marginTop: 16 }}>
      <h3>AI Demo</h3>
      <p style={{ color: '#a6b4d0', marginTop: 0 }}>Calls backend /api/ai/complete using your configured API key.</p>
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={4}
        style={{ width: '100%', background: '#141b34', color: '#eaf0ff', border: '1px solid #2a335a', borderRadius: 8, padding: 8 }}
      />
      <div style={{ marginTop: 8, display: 'flex', gap: 8 }}>
        <button onClick={onRun} disabled={loading} style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #2a335a', background: '#1a2448', color: '#eaf0ff' }}>
          {loading ? 'Running…' : 'Run AI'}
        </button>
      </div>
      {error && <p style={{ color: '#ff6a6a' }}>{error}</p>}
      {answer && (
        <pre style={{ whiteSpace: 'pre-wrap', background: '#0b1020', padding: 12, borderRadius: 8, border: '1px solid #2a335a', marginTop: 8 }}>{answer}</pre>
      )}
    </section>
  );
}
