import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';

function useSpeech() {
  const synth = useMemo(() => (typeof window !== 'undefined' ? window.speechSynthesis : null), []);
  const recognitionRef = useRef<any>(null);
  const [listening, setListening] = useState(false);

  useEffect(() => {
    const anyWindow = window as any;
    const SR = anyWindow.SpeechRecognition || anyWindow.webkitSpeechRecognition;
    if (SR) {
      const rec = new SR();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';
      recognitionRef.current = rec;
    }
  }, []);

  const speak = (text: string) => {
    if (!synth) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1;
    synth.cancel();
    synth.speak(utter);
  };

  const startListening = (onResult: (text: string) => void) => {
    const rec = recognitionRef.current;
    if (!rec) return alert('Voice input not supported in this browser');
    setListening(true);
    rec.onresult = (e: any) => {
      const text = e.results?.[0]?.[0]?.transcript || '';
      setListening(false);
      onResult(text);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  return { speak, startListening, listening };
}

export function Tutor() {
  const [messages, setMessages] = useState<{ role: 'user'|'assistant'; text: string }[]>([]);
  const [input, setInput] = useState('Explain quadratic equations with a quick example for WAEC.');
  const [loading, setLoading] = useState(false);
  const { speak, startListening, listening } = useSpeech();

  const send = async (text: string) => {
    const msg = text.trim();
    if (!msg) return;
    setMessages((m) => [...m, { role: 'user', text: msg }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/tutor/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, context: 'Nigerian SS3 WAEC/NECO/JAMB curriculum' }),
      });
      const data = await res.json();
      const reply = data.reply || data.completion || 'Sorry, I could not respond.';
      setMessages((m) => [...m, { role: 'assistant', text: reply }]);
      speak(reply);
    } catch (e: any) {
      setMessages((m) => [...m, { role: 'assistant', text: 'Network error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main" style={{ maxWidth: 900, margin: '0 auto' }}>
      <h2>AI Tutor (Voice + Text)</h2>
      <p>Ask curriculum questions. Click Mic to speak. The tutor replies with voice.</p>

      <div style={{ border: '1px solid #333', borderRadius: 8, padding: 12, minHeight: 260, marginBottom: 12 }}>
        {messages.length === 0 && <p style={{ opacity: 0.7 }}>No messages yet. Try a prompt or tap Mic.</p>}
        {messages.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}
            style={{ margin: '8px 0', textAlign: m.role === 'user' ? 'right' : 'left' }}>
            <span style={{ display: 'inline-block', background: m.role === 'user' ? '#1f7a8c' : '#233', color: '#fff', padding: '8px 12px', borderRadius: 14 }}>
              {m.text}
            </span>
          </motion.div>
        ))}
        {loading && <p style={{ opacity: 0.7 }}>Thinking…</p>}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question…"
               style={{ flex: 1, padding: 10, borderRadius: 8, border: '1px solid #333', background: '#111', color: '#fff' }} />
        <button className="btn primary" onClick={() => send(input)} disabled={loading}>Send</button>
        <button className="btn" onClick={() => startListening((t) => send(t))} disabled={listening || loading}>
          {listening ? 'Listening…' : 'Mic'}
        </button>
      </div>
    </main>
  );
}
