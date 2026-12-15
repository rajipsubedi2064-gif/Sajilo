# Sipalu

Local skilled services platform built with Express 5, PostgreSQL (`pg`), `bcryptjs`, JWT `httpOnly` cookies, and a React + Vite + Tailwind CSS frontend.

## Backend Setup

1. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your PostgreSQL credentials, `CLIENT_URL`, and a strong `JWT_SECRET`:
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

## Frontend Setup (Sprint 3)

1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Default:
   ```env
   VITE_API_URL=http://localhost:8000/api
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Run unit tests and production build:
   ```bash
   npm test
   npm run build
   ```

## Sprint 3 Auth Integration

- **CORS with credentials**: Backend enables `cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true })`.
- **API client**: `frontend/src/api/client.js` and `frontend/src/api/auth.js` wrap `fetch` with `credentials: "include"` and clear network error handling.
- **Auth state**: `AuthProvider` (`frontend/src/context/AuthProvider.jsx`) loads `/api/auth/me` on mount and provides `user`, `loading`, `login`, `register`, `logout`, and `refreshUser`.
- **Route guards**: `ProtectedRoute` redirects unauthenticated users to `/login` (preserving the intended path); `GuestRoute` redirects authenticated users to `/dashboard`.
- **Dashboard**: Displays the logged-in user's name, email, role, account creation date/time, role workspace guide, profile refresh, and sign-out action.

## API Endpoints

- `GET /api/health` — Health check
- `POST /api/auth/register` — Create account (`name` or `fullName`, `email`, `password`, `role`: `"customer"` / `"Find a service"` or `"provider"` / `"Offer a service"`)
- `POST /api/auth/login` — Sign in (`email`, `password`, optional `role`: `"customer"`, `"provider"`, or `"admin"`) and receive an `httpOnly` JWT cookie (`token`)
- `POST /api/auth/logout` — Clear auth cookie
- `GET /api/auth/me` — Get current authenticated user

## Sprint 4 Features
- **RBAC**: `protect` middleware fetches user from PostgreSQL and attaches `req.userId` and `req.userRole`; `authorize(...roles)` enforces role-based access.
- **Admin**: `GET /api/admin/users` (admin-only) and `AdminUsers` page guarded by `AdminRoute`.
- **Services CRUD**: Full PostgreSQL-backed CRUD at `/api/services` with ownership checks and connected `Services` page.
- **Pages**: Added `Bookings` and `Profile` pages with updated `Navbar` and `App` routes.
