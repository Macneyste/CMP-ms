# Architecture Overview

## Monorepo Layout

- `backend/`: Express API, models, business logic, seed scripts
- `frontend/`: React SPA with premium design system and route shells
- `docs/`: architecture, setup, deployment, and contributor guidance

## Backend Modules

- `config`: environment, database, and runtime config
- `middlewares`: security, auth, error handling
- `models`: MongoDB collections and indexes
- `routes`: API surface grouped by domain
- `services`: external integrations and domain logic
- `validations`: request validation rules

## Frontend Modules

- `app`: app bootstrapping and manifests
- `layouts`: public and dashboard shells
- `pages`: public, auth, buyer, seller, and admin page entrypoints
- `components`: shared UI primitives and layout sections
- `styles`: design tokens and global styles

