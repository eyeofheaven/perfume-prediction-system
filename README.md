# 🌸 Perfume Prediction System (PPS)

> **B.Tech Minor Project** — A luxury AI-powered fragrance recommendation platform

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-47A248?logo=mongodb)](https://mongodb.com)
[![Node.js](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs)](https://nodejs.org)

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    User (Browser)                           │
└─────────────────────┬───────────────────────────────────────┘
                      │
         ┌────────────▼─────────────┐
         │  React + Vite Frontend   │  Port 5173 / 80
         │  TypeScript + Tailwind   │
         │  Framer Motion           │
         └────────────┬─────────────┘
                      │ HTTP/REST
         ┌────────────▼─────────────┐
         │  Node.js + Express API   │  Port 5000
         │  JWT Auth + bcrypt       │
         │  Rate Limiting           │
         └──────┬─────────┬─────────┘
                │         │
    ┌───────────▼──┐  ┌───▼────────────────┐
    │   MongoDB    │  │  FastAPI ML Service │  Port 8000
    │   Mongoose   │  │  CountVectorizer    │
    │   500+ docs  │  │  Cosine + Jaccard   │
    └──────────────┘  │  Hybrid Engine      │
                      └────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- Python 3.10+
- MongoDB 7.0 (local or Atlas)

### 1. Clone & Setup

```bash
git clone <your-repo-url>
cd perfume-prediction-system
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

### 2. Backend

```bash
cd backend
npm install
npm run dev
# → Running on http://localhost:5000
```

### 3. Seed Database (500+ perfumes)

```bash
cd scripts
node seed.js
# → Seeded 502 perfumes successfully!
```

### 4. ML Service

```bash
cd ml-service
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
# → FastAPI running on http://localhost:8000
# → Loaded 502 perfumes from MongoDB
```

### 5. Frontend

```bash
cd frontend
npm install
npm run dev
# → Vite running on http://localhost:5173
```

### Docker (All Services)

```bash
docker-compose up --build
# → All 4 services start automatically
```

---

## 📁 Project Structure

```
perfume-prediction-system/
├── frontend/           # React + Vite + TypeScript
├── backend/            # Node.js + Express + JWT
├── ml-service/         # Python + FastAPI + Scikit-learn
├── scripts/            # Database seeder (500+ perfumes)
├── docs/               # API documentation
├── docker-compose.yml  # Multi-service orchestration
└── .env.example        # Environment template
```

---

## 🤖 ML Recommendation Engine

### Algorithm: Hybrid Content-Based Filtering

```
Step 1: Build metadata soup per perfume
        soup = topNotes + middleNotes + baseNotes + family + gender + season

Step 2: CountVectorizer (n-gram range: 1-2, max_features: 5000)

Step 3: For user query, build query soup from wizard inputs

Step 4: Cosine Similarity = dot(query_vec, perfume_vecs) / (||q|| × ||p||)

Step 5: Jaccard Similarity = |UserNotes ∩ PerfumeNotes| / |UserNotes ∪ PerfumeNotes|

Step 6: Hybrid Score = 0.6 × Cosine + 0.4 × Jaccard

Step 7: Pre-filter by budget/longevity/sillage/gender

Step 8: Sort descending → Return Top 10
```

---

## 🔐 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | None | Register user |
| POST | `/api/auth/login` | None | Login + JWT |
| GET | `/api/auth/me` | JWT | Current user |
| GET | `/api/perfumes` | None | List + filter + search |
| GET | `/api/perfumes/:id` | None | Perfume detail |
| GET | `/api/perfumes/trending` | None | Trending perfumes |
| GET | `/api/perfumes/featured` | None | Featured perfumes |
| GET | `/api/perfumes/notes` | None | All unique notes |
| GET | `/api/perfumes/compare?a=&b=` | None | Compare two perfumes |
| POST | `/api/recommendations` | Optional | Get recommendations |
| GET | `/api/recommendations/history` | JWT | User history |
| GET | `/api/users/favorites` | JWT | User favorites |
| POST | `/api/users/favorites/:id` | JWT | Toggle favorite |
| GET | `/api/admin/stats` | Admin | Dashboard stats |
| POST | `/api/admin/perfumes` | Admin | Create perfume |
| DELETE | `/api/admin/perfumes/:id` | Admin | Delete perfume |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#090909` / `#0E0E10` |
| Champagne Gold | `#D6B370` |
| Soft Gold | `#E4C78B` |
| Glass Surface | `rgba(255,255,255,0.06)` |
| Glass Blur | `backdrop-filter: blur(25px)` |
| Font | SF Pro Display / Inter |

---

## 👤 Default Admin Account

After seeding, create an admin account:
1. Register at `/register`
2. In MongoDB: `db.users.updateOne({email: "your@email.com"}, {$set: {role: "admin"}})`

---

## 📊 Dataset

- **502 total perfumes** (20 iconic real + 482 synthetic)
- **50+ brands** including luxury and budget tiers
- **10 fragrance families**
- **Price range**: ₹200 – ₹35,000+
- **Notes**: 35 top, 45 heart, 40 base (normalized vocabulary)

---

## 🏗️ Deployment

- **Frontend**: Vercel — `npm run build` → deploy `dist/`
- **Backend**: Render/Railway — set env variables
- **ML Service**: Render (Docker) or AWS EC2
- **Database**: MongoDB Atlas (free tier: 512MB)

---

## 📚 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, TypeScript, TailwindCSS v3, Framer Motion, React Query, Axios |
| Backend | Node.js 20, Express 4, JWT, bcrypt, Helmet, CORS, Morgan |
| Database | MongoDB 7, Mongoose 8 |
| ML Service | Python 3.11, FastAPI, Scikit-learn, Pandas, NumPy, PyMongo |
| DevOps | Docker, Docker Compose, Nginx |

---

*Made with ❤️ for B.Tech Minor Project — Computer Science & Engineering*
