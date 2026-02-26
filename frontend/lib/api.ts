import { Alert, CityEnvironmentalData, CityTrend, CopilotResponse } from '@/types/climate';

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/$/, '');

if (!API_BASE) {
  throw new Error('NEXT_PUBLIC_API_BASE_URL is not set. Configure it in frontend .env or Vercel environment variables.');
}

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }
  return response.json();
}

export const api = {
  cities: () => getJson<string[]>('/api/cities'),
  liveData: () => getJson<CityEnvironmentalData[]>('/api/live-data'),
  alerts: () => getJson<Alert[]>('/api/alerts'),
  trends: () => getJson<CityTrend[]>('/api/trends'),
  copilot: async (question: string, city?: string): Promise<CopilotResponse> => {
    const response = await fetch(`${API_BASE}/api/copilot`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, city }),
    });
    if (!response.ok) {
      throw new Error('Copilot request failed');
    }
    return response.json();
  },
  copilotStream: async (
    question: string,
    onChunk: (chunk: string) => void,
    city?: string,
  ): Promise<void> => {
    const response = await fetch(`${API_BASE}/api/copilot/stream`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, city }),
    });
    if (!response.ok || !response.body) {
      throw new Error('Streaming copilot request failed');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      onChunk(decoder.decode(value, { stream: true }));
    }
  },
};
