# TeachTeam

Multi-role tutor and lab-assistant hiring platform.

**Stack:** React + TypeScript (Vite) · Node.js + Express · TypeORM (SQLite for local dev, MySQL-ready) · REST (GraphQL reserved for admin).

**Roles:** Candidate · Lecturer · Admin.

## Structure

```
client/   React + TS frontend (Vite)
server/   Express + TS backend with TypeORM
```

## Local development

```bash
# server
cd server
cp .env.example .env
npm install
npm run dev

# client (separate terminal)
cd client
npm install
npm run dev
```

Server runs on `http://localhost:4000`, client on `http://localhost:5173`.

## Swapping the database driver

`server/src/db/data-source.ts` reads `DB_DRIVER` from env (`sqlite` | `mysql`). Entities and queries don't need to change when swapping.
