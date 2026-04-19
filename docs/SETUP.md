# Setup Guide

1. Install Node.js 18 and Docker.
2. Run `npm install` from the repository root.
3. Copy `.env.example` to `.env` and fill in secrets.
4. Start local infrastructure with `docker compose up -d`.
5. Run `npm run dev`.

## Notes

- MongoDB defaults to `mongodb://127.0.0.1:27017/cmp-ms`
- Redis defaults to `redis://127.0.0.1:6379`
- Frontend defaults to `http://localhost:5173`
- Backend defaults to `http://localhost:5000`

