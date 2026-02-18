# Rideshare Compare

Full-stack web application to compare Uber and Lyft ride options by price, ETA, distance, and availability.

## Stack
- **Backend:** Node.js, Express, SQLite, JWT auth, bcrypt, Joi validation
- **Frontend:** React + Vite + TypeScript, responsive UI, dynamic filtering
- **Testing:** Vitest, Supertest, React Testing Library
- **DevOps:** Docker, Docker Compose, GitHub Actions CI

## Quick start
```bash
cp .env.example .env
npm install
npm run dev
```

Backend runs on `http://localhost:4000`, frontend on `http://localhost:5173`.

## Scripts
```bash
npm run dev        # start backend + frontend in parallel
npm run test       # run all tests
npm run lint       # lint backend + frontend
npm run build      # build backend + frontend
```

## Docker
```bash
docker compose up --build
```

## API overview
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/rides/compare` (JWT required)
- `GET /api/rides/history` (JWT required)

## Notes
- App uses mock provider adapters for Uber/Lyft simulation with realistic variation.
- Passwords are hashed with bcrypt.
- Request/response payloads validated through Joi.
