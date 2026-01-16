# AccessGateApi

AccessGateApi is a minimal Express + TypeScript backend that provides authentication, user management, and admin routes with token refresh support and auditing utilities. The project is organized for clarity and easy extension.

**Status:** Drafted documentation — follow sections below to run and extend the project.

## Contents

- **Overview:** Brief description and goals.
- **Getting Started:** Prerequisites, installation, and run commands.
- **Environment:** Required environment variables.
- **Project Structure:** Key files and folders under `src/` and purpose.
- **API Summary:** Routes and short examples for `auth`, `user`, and `admin`.
- **Development:** Scripts, tests, and common tasks.
- **Contributing & License**

## Overview

AccessGateApi implements a small authentication system with refresh tokens, audit logging, and role-based middleware. It's written in TypeScript and organizes controllers, routes, models, middleware, and utilities under `src/` for easy maintenance.

## Getting Started

### Prerequisites

- Node.js (16+ recommended)
- npm or yarn
- A relational database supported by your ORM/DB client (Postgres, MySQL, etc.)

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

### Build (production)

```bash
npm run build
npm start
```

## Environment Variables

Create a `.env` file in the project root or set environment variables in your deployment platform. Typical variables used by the project:

- `PORT` : port the server listens on (e.g. `3000`)
- `DATABASE_HOST` : database host
- `DATABASE_PORT` : database port
- `DATABASE_USERNAME` : database user
- `DATABASE_PASSWORD` : database password
- `DATABASE_NAME` : database name
- `JWT_SECRET` : secret key for signing access tokens
- `NODE_ENV` : `development` or `production`

Adjust these names if your `src/config/db.ts` or other config files expect different env keys.

## Project Structure

Top-level files:

- `server.ts` — application entrypoint that starts the Express server.
- `tsconfig.json`, `package.json` — TypeScript and npm config.
- `Readme.md` — this documentation.

Key `src/` folders and files:

- `src/config/`:
  - `db.ts` — database configuration and connection setup.

- `src/controllers/`:
  - `auth.controller.ts` — handles register/login/refresh/logout flows.
  - `user.controller.ts` — user CRUD and profile endpoints.
  - `admin.controller.ts` — admin-only actions.

- `src/middleware/`:
  - `authMiddleware.ts` — verifies access tokens and attaches user to requests.
  - `adminMiddleware.ts` — authorizes admin-only routes.

- `src/models/`:
  - `User.ts`, `RefreshToken.ts`, `AuditLog.ts`, `index.ts` — data models and associations.

- `src/route/`:
  - `auth.route.ts`, `user.route.ts`, `admin.route.ts` — route definitions that wire controllers & middleware.

- `src/types/`:
  - `auth.types.ts`, `user.types.ts` — shared TypeScript types/interfaces.

- `src/utils/`:
  - `auditLogger.utils.ts` — helpers for audit logging.
  - `refreshTokenGenerator.utils.ts` — helpers to create/manage refresh tokens.

## API Summary

This is a brief reference for main routes. Replace base path as configured (commonly `/api`).

- **Auth** (`src/route/auth.route.ts`)
  - `POST /api/auth/register` — create a new user (body: name, email, password)
  - `POST /api/auth/login` — authenticate user and return access + refresh tokens (body: email, password)
  - `POST /api/auth/refresh` — exchange a refresh token for a new access token
  - `POST /api/auth/logout` — invalidate refresh token

- **User** (`src/route/user.route.ts`)
  - `GET /api/user/me` — get current user profile (requires auth)
  - `PUT /api/user` — update user profile (requires auth)

- **Admin** (`src/route/admin.route.ts`)
  - Admin-only routes; protected by `adminMiddleware.ts`.

Example using `curl` for login:

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"secret"}'
```

## Development Notes

- Use `npm run dev` for local development with automatic restart (e.g. via `ts-node-dev` or nodemon).
- Linting, formatting, and testing commands will depend on `package.json` scripts; add scripts as needed:

```json
{
  "scripts": {
    "dev": "nodemon --watch 'src' --exec ts-node src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js"
  }
}
```

Adjust the scripts to match your preferred tooling (vite, pm2, Docker, etc.).

## Testing

Add unit/integration tests with your preferred framework (Jest, Vitest). Include scripts such as `npm test` and CI configuration in `.github/workflows/` if desired.

## Contributing

- Fork the repo, create a feature branch, and open a pull request with a clear description.
- Follow the code style and add tests for new functionality.

## License

Specify a license in `package.json` and add a `LICENSE` file if this is intended to be an open-source project.

## Notes & Next Steps

- Confirm exact environment variable names used in `src/config` and update the Environment section as needed.
- Add concrete example request/response bodies for each endpoint once API shapes are finalized.

---
Updated README for quick onboarding and developer reference.
