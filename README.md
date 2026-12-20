# SEMS 2.0 — Student Portal

Frontend-only web application for the University of Prishtina student portal.

**Tech stack:** React 18 + Vite + React Router + plain CSS

All data is loaded from local JSON files — no backend or database required.

---

## How to run

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173**

| Demo account | ID | Password |
|---|---|---|
| Student | `111` | `student123` |
| Professor | `000` | `profesor123` |

---

## Deploy on Vercel

1. Push the repo to GitHub
2. Import the project in Vercel
3. Vercel reads `vercel.json` automatically — no extra configuration needed

---

## Build

```bash
npm run build --prefix client
```

The built files are output to `client/dist`.
