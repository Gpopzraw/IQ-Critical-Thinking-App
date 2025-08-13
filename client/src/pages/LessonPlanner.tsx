import React, { useState } from 'react';

export function LessonPlanner() {
  const [topic, setTopic] = useState('Quadratic Equations');
  const [exam, setExam] = useState<'WAEC'|'NECO'|'JAMB'>('WAEC');
  const [level, setLevel] = useState('SS3');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/lesson-plans/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, exam, level }),
      });
      const data = await res.json();
      setResult(data.plan || data.planText || data);
    } catch (e) {
      setResult({ error: 'Failed to generate plan' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main" style={{ maxWidth: 860, margin: '0 auto' }}>
      <h2>Lesson Plan Generator</h2>
      <div className="card" style={{ padding: 16 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Topic"
                 style={{ flex: 1, minWidth: 240 }} />
          <select value={exam} onChange={(e) => setExam(e.target.value as any)}>
            <option value="WAEC">WAEC</option>
            <option value="NECO">NECO</option>
            <option value="JAMB">JAMB</option>
          </select>
          <input value={level} onChange={(e) => setLevel(e.target.value)} placeholder="Level (e.g., SS3)" />
          <button className="btn primary" onClick={generate} disabled={loading}>
            {loading ? 'Generating…' : 'Generate Plan'}
          </button>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        {!result && <p style={{ opacity: 0.7 }}>Enter a topic and generate a plan.</p>}
        {result && (
          <pre style={{ whiteSpace: 'pre-wrap', background: '#111', color: '#fff', padding: 12, borderRadius: 8 }}>
            {typeof result === 'string' ? result : JSON.stringify(result, null, 2)}
          </pre>
        )}
      </div>
    </main>
  );
}
