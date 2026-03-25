# PerformanceLab

A full-stack personal performance tracking platform. Log training sessions, sleep, focus, reaction time, and daily readiness.

---

## Features

| Module | What it does |
|---|---|
| **Dashboard** | Aggregated snapshot of all recent metrics |
| **Workouts** | Log sets/reps/weight; per-muscle analytics with e1RM (Epley formula) and volume charts |
| **Training** | Planned sessions based on progressive overload history |
| **Sleep** | Track duration and quality; trend visualisation |
| **Focus** | Log focus sessions and monitor cognitive load over time |
| **Reaction** | In-app reaction time tests with historical tracking |
| **Readiness** | Daily readiness score combining all bio-metrics |

Additional: JWT authentication, dark theme, english i18n.

---

## Tech Stack

**Backend** — Spring Boot 3.2 (Java 17), PostgreSQL, Spring Security + JWT, JPA/Hibernate
**Frontend** — React 19, TypeScript, Vite 7, Bootstrap, Recharts, React Router v7
**Database** — PostgreSQL 18.3
---

## Project Structure

```
performance-lab/
├── backend/    # REST API — Spring Boot on port 3001
└── frontend/   # SPA — Vite dev server on port 5173
```

---

## Getting Started

### Prerequisites

- Java 17+
- Node.js 18+
- PostgreSQL running locally

### Backend

```bash
# Set environment variables
export DB_URL=jdbc:postgresql://localhost:5432/performancelab
export DB_USERNAME=your_user
export DB_PASSWORD=your_password
export JWT_SECRET=your_secret

cd backend
./mvnw spring-boot:run
# API → http://localhost:3001
```

### Frontend

```bash
cd frontend
npm install
npm run dev
# App → http://localhost:5173
```

---

## Analytics Engine

- **e1RM** calculated via Epley formula: `weight × (1 + reps / 30)`
- **Training type classification**: Neuromuscular / Hypertrophy / Endurance based on reps, %e1RM, and RIR
- **Per-muscle analytics**: tonnage, effective sets (RIR ≤ 3, load ≥ 40% e1RM), intensity distribution

---

## Roadmap

- ML-based performance prediction with AI-suggested weights
- Wearable device integration (HRV, sleep tracking)
- HRV analysis module
- Mobile app

---

## License

MIT
