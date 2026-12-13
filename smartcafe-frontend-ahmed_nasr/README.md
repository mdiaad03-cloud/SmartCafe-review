# Smart Cafe Frontend

React + Vite + Tailwind CSS v4 frontend for the Smart Cafe graduation project (BUA / Digital Pioneers of Egypt).

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## Environment Variables
- `VITE_API_BASE_URL`: Spring Boot backend URL (default `http://localhost:8080`)
- `VITE_PUBLIC_URL`: Public frontend URL encoded into table QR codes (default `http://localhost:5173`)

## Scripts
- `npm run dev` — Start Vite dev server
- `npm run build` — Production build
- `npm run test` — Run Vitest + React Testing Library tests
- `npm run lint` — Run oxlint
