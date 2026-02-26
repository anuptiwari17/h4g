# GreenPulse AI 🌍

Real-Time Climate Risk AI Copilot for hackathons and civic intelligence demos.

## What it does
- Continuously ingests **live air quality + weather signals**
- Runs **Pathway-oriented streaming transforms** and anomaly detection
- Computes city-level **climate risk scores** in real time
- Powers an AI copilot with **live RAG context** (guidelines + live metrics)
- Auto-updates the UI every 30 seconds (no manual refresh)

## Stack
- **Frontend:** Next.js 14 (App Router), TailwindCSS, TypeScript
- **Backend:** FastAPI, Pathway pipeline module, async polling engine
- **AI:** Groq API (Llama/Mixtral compatible)
- **Data APIs:** OpenAQ, OpenWeatherMap

## Architecture
Live APIs → Pathway ingestion layer → Streaming joins/transforms → Live state + trend history → RAG context builder → Groq reasoning → FastAPI endpoints → Next.js dashboard

## Required Endpoints
- `GET /api/cities`
- `GET /api/live-data`
- `GET /api/alerts`
- `GET /api/trends`
- `POST /api/copilot`
- `POST /api/copilot/stream` (token-like streamed response)

## Folder Structure

```text
GreenPulse-AI/
  backend/
    app/
      api/
      models/
      pathway/
      rag/
      services/
    requirements.txt
    .env.example
  frontend/
    app/
    components/
    lib/
    types/
    .env.example
  docker-compose.yml
```

## Setup (Local)

### 1) Backend
```bash
cd backend
python -m venv .venv
. .venv/Scripts/activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 2) Frontend
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open http://localhost:3000

## Environment Variables
Backend (`backend/.env`):
- `OPENAQ_API_KEY`
- `OPENWEATHER_API_KEY`
- `GROQ_API_KEY`
- `GROQ_MODEL`
- `MONITORED_CITIES`
- `POLL_INTERVAL_SECONDS`

Frontend (`frontend/.env`):
- `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000`

## Docker (Optional)
```bash
docker compose up --build
```

## Hackathon Pitch
GreenPulse AI turns fragmented climate signals into live, citizen-friendly action. It combines real-time streaming ingestion, lightweight risk intelligence, and LLM guidance so communities can quickly understand: **what is changing, where risk is rising, and what to do now**.

## Notes
- Pathway is implemented as the streaming core abstraction in `backend/app/pathway/pipeline.py` and live-RAG integration hooks in `backend/app/rag/live_rag.py`.
- If API keys are missing, fallback values keep demo flow running for UI validation.
