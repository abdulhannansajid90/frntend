# EcoSort Campus App

An AI-powered Waste Classification & Campus Bin Locator application.

## Railway Deployment Instructions

1. Push the repo to GitHub.
2. Go to railway.app → New Project → Deploy from GitHub repo.
3. Select the repo. Railway will detect the `server/` folder via `railway.toml`.
4. In Railway project settings → Variables, add:
   - `ANTHROPIC_API_KEY = your_actual_key`
   - `ALLOWED_ORIGIN = https://your-frontend-domain.com`
5. Railway will auto-deploy on every push to main.
6. Copy the Railway-assigned public URL (e.g., `https://ecosort-backend.up.railway.app`).
7. Set `VITE_BACKEND_URL` to that URL in your frontend `.env` before building.
