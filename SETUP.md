# Fikadu Diriba Portfolio — Setup Guide

## Prerequisites
- Node.js v18+ installed
- MySQL Server running locally
- A terminal with npm available

---

## 1. Install dependencies

Open two terminals (or use the commands sequentially):

```bash
# Frontend
cd frontend
npm install

# Backend
cd ../backend
npm install
```

---

## 2. Configure the database

1. Copy and edit the env file if needed:
   ```bash
   # backend/.env is already created with your password
   # DB_PASSWORD=Fike@4628  ← already set
   ```

2. Run the seed script (no mysql CLI needed — uses Node directly):
   ```bash
   cd backend
   npm run seed
   ```
   This creates `portfolio_db`, all tables, and seeds all data automatically.

---

## 3. Start the development servers

**Backend** (port 5000):
```bash
cd backend
npm run dev
```

**Frontend** (port 3000):
```bash
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 4. Personalise the portfolio

| What to change | Where |
|---|---|
| Your name | `Hero.jsx`, `Navbar.jsx`, `Footer.jsx`, `CV.jsx` |
| Your photo | Replace the emoji placeholder in `Hero.jsx` and `About.jsx` with `<img src="..." />` |
| Social links | `Hero.jsx` SOCIALS array and `Footer.jsx` SOCIALS array |
| Projects | `backend/src/schema.sql` seed data (or add via MySQL directly) |
| CV PDF | Place your PDF at `frontend/public/Fikadu_Diriba_CV.pdf` |
| Skills proficiency | `Skills.jsx` PROFICIENCY array |
| Experience timeline | `Experience.jsx` TIMELINE array |

---

## 5. Build for production

```bash
cd frontend
npm run build
# Outputs to frontend/dist/
```

---

## Project structure

```
fullstack-portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/     # All React sections
│   │   ├── hooks/          # useCustomCursor, useReveal, useTypingAnimation, useTilt
│   │   ├── App.jsx         # Root component
│   │   └── index.css       # Tailwind + all custom animations
│   ├── index.html
│   ├── vite.config.js
│   └── tailwind.config.js
└── backend/
    ├── src/
    │   ├── routes/         # projects, contact, skills
    │   ├── db.js           # MySQL2 connection pool
    │   ├── server.js       # Express app
    │   └── schema.sql      # DB schema + seed data
    └── .env
```
