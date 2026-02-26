'use client';

import { FormEvent, useState } from 'react';

import { api } from '@/lib/api';

type Message = { role: 'user' | 'assistant'; content: string };

const starterPrompts = [
  'Is pollution rising today?',
  'Which cities are at highest risk?',
  'Health precautions for high AQI?',
];

export default function CopilotChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [question, setQuestion] = useState('');
  const [loading, setLoading] = useState(false);

  const ask = async (value: string) => {
    if (!value.trim()) return;
    setLoading(true);
    setMessages((prev) => [...prev, { role: 'user', content: value }]);
    setQuestion('');

    try {
      let assistantText = '';
      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

      await api.copilotStream(value, (chunk) => {
        assistantText += chunk;
        setMessages((prev) => {
          const next = [...prev];
          const last = next[next.length - 1];
          if (last && last.role === 'assistant') {
            last.content = assistantText;
          }
          return next;
        });
      });
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Copilot is temporarily unavailable.' }]);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await ask(question);
  };

  return (
    <div className='space-y-4'>
      <div className='card bg-slate-900/70'>
        <div className='flex items-center justify-between'>
          <h2 className='section-title text-lg'>AI Climate Copilot</h2>
          <span className='chip'>Live RAG</span>
        </div>
        <p className='section-subtitle mt-1'>Ask about pollution risk, city comparisons, and safety guidance.</p>
        <div className='mt-3 flex flex-wrap gap-2'>
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => void ask(prompt)}
              className='chip text-sm hover:border-primary hover:text-white'
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      <div className='card min-h-64 space-y-3 bg-slate-900/70'>
        {messages.length === 0 && <p className='text-slate-400'>Start by asking a climate risk question.</p>}
        {messages.map((message, idx) => (
          <div
            key={idx}
            className={`rounded-lg border p-3 ${message.role === 'user' ? 'border-primary/30 bg-slate-800' : 'border-slate-700/70 bg-slate-900'}`}
          >
            <p className='text-xs uppercase text-slate-400'>{message.role}</p>
            <p className='mt-1 text-sm leading-relaxed'>{message.content}</p>
          </div>
        ))}
        {loading && <p className='text-sm text-slate-400'>Analyzing real-time signals...</p>}
      </div>

      <form onSubmit={onSubmit} className='card bg-slate-900/70'>
        <label htmlFor='question' className='text-sm text-slate-300'>Your question</label>
        <div className='mt-2 flex gap-2'>
          <input
            id='question'
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder='e.g., Compare Delhi and Mumbai risk this hour'
            className='input-base'
          />
          <button
            type='submit'
            disabled={loading}
            className='btn-primary'
          >
            Ask
          </button>
        </div>
      </form>
    </div>
  );
}
