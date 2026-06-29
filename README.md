# Personal Finance AI Assistant

A modern fintech web app built with React, TypeScript, Vite, Tailwind CSS, Recharts, Framer Motion, and a FastAPI backend.

## Features
- Upload bank statements (CSV/PDF)
- Auto-categorize transactions
- Forecast spending trends
- AI-powered finance chat insights
- Responsive dashboard with charts and budget guidance

## Run the frontend
```bash
npm install
npm run dev
```

## Run the backend
```bash
cd backend
python -m venv .venv
source .venv/bin/activate  # On Windows use .venv\\Scripts\\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
