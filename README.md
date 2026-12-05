# Sipalu Backend

Authentication backend (registration & sign in) for **Sipalu**, built with Express 5, PostgreSQL (`pg`), `bcryptjs`, and JWT `httpOnly` cookies.

## Setup

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your PostgreSQL credentials and a strong `JWT_SECRET`:
   ```bash
   cp .env.example .env
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. Optional admin seed (for the **Admin** sign-in tab):
   ```bash
   npm run db:seed-admin
   ```

## API Endpoints

- `GET /api/health` — Health check
- `POST /api/auth/register` — Create account (`name` or `fullName`, `email`, `password`, `role`: `"customer"` / `"Find a service"` or `"provider"` / `"Offer a service"`)
- `POST /api/auth/login` — Sign in (`email`, `password`, optional `role`: `"customer"`, `"provider"`, or `"admin"`) and receive an `httpOnly` JWT cookie (`token`)
- `POST /api/auth/logout` — Clear auth cookie
- `GET /api/auth/me` — Get current authenticated user
