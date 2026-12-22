# FuturePath AI – Deployment Guide (Render)

## Option 1: One-Click Blueprint Deploy on Render (Recommended)
1. Push this `futurepath-ai` folder to a GitHub repository.
2. Log in to [Render](https://dashboard.render.com).
3. Click **New +** -> **Blueprint**.
4. Connect your GitHub repository containing `render.yaml`.
5. When prompted, enter your `GEMINI_API_KEY` (optional — grounded fallback works even without it).
6. Click **Apply**. Render will automatically create:
   - `futurepath-db` (PostgreSQL)
   - `futurepath-ai-api` (FastAPI backend)
   - `futurepath-ai-web` (React + Vite static site)

> **Important:** After Render assigns your actual URLs (for example `https://futurepath-ai-api-xxxx.onrender.com` and `https://futurepath-ai-web-xxxx.onrender.com`), verify:
> - On `futurepath-ai-web` -> **Environment**, `VITE_API_BASE_URL` matches your backend URL (then trigger a manual deploy if changed).
> - On `futurepath-ai-api` -> **Environment**, `CORS_ORIGINS` includes your exact frontend URL.

## Option 2: Manual Deploy on Render
### Backend (Web Service)
- **Root Directory**: `backend`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
- **Env Vars**: `JWT_SECRET_KEY`, `DATABASE_URL` (PostgreSQL), `CORS_ORIGINS`, `GEMINI_API_KEY`

### Frontend (Static Site)
- **Root Directory**: `frontend`
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- **Rewrite Rule**: Source `/*` -> Destination `/index.html` (Rewrite)
- **Env Var**: `VITE_API_BASE_URL` = your backend Render URL
