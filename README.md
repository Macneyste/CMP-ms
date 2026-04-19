# Premium Car Marketplace

Enterprise-grade MERN marketplace scaffold for buying, selling, comparing, and managing premium vehicle listings.

## Stack

- `frontend`: React + Vite + Tailwind CSS
- `backend`: Node.js + Express + MongoDB (Mongoose)
- `realtime`: Socket-ready backend structure
- `ops`: Docker, GitHub Actions, environment templates

## Quick Start

```bash
npm install
cp .env.example .env
docker compose up -d
npm run dev
```

## Current Scope

This repository currently includes:

- Monorepo workspace setup
- Secure Express API foundation
- Core Mongoose models for users, cars, and inquiries
- Premium frontend shell with public, auth, buyer, seller, and admin route groups
- Tailwind design tokens aligned to the premium marketplace brief
- Seed-ready structure and deployment starter files

## Planned Milestones

1. Authentication, RBAC, and session management
2. Listing CRUD, moderation, and media workflows
3. Search, saved searches, favorites, and comparison
4. Messaging, bookings, analytics, and admin operations
5. Payments, notifications, and production hardening

## Git Workflow

Local commits are intended to be made at meaningful milestones so the project history stays clean and easy to push to GitHub later from VS Code or the terminal.

