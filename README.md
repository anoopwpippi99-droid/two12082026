# ExamHub India — Competitive Examination Information & Discovery Platform

An extensible, modern full-stack web application designed for students and aspirants across India to discover, track, and prepare for upcoming **government and competitive examinations** (SSC, Railway/RRB, UPSC, Banking/IBPS/SBI, State PSCs, Defence, Police, and Teaching).

---

## 🌟 Key Features

* **Dynamic Date & Status Engine**: Evaluates exam lifecycle in real-time (`APPLICATION_NOT_STARTED`, `APPLICATION_OPEN`, `APPLICATION_CLOSING_SOON`, `APPLICATION_CLOSED`, `EXAM_DATE_ANNOUNCED`, `EXAM_COMPLETED`, `RESULT_AVAILABLE`).
* **Multi-Unit Live Countdowns**: Ticking countdown timers (Days, Hours, Minutes, Seconds) with automatic urgency color transitions (Red for &lt; 48 hours, Orange for &lt; 7 days, Yellow for &lt; 30 days, Green for &gt; 30 days).
* **Strict Source Transparency**: Every examination displays its original official source (`source_name`, `source_url`, `source_type`: `OFFICIAL` vs `EXPECTED`/`TENTATIVE`, `last_verified_at`, and verification stamp).
* **Modular Source Ingestion Architecture**: Extensible collector pipeline with abstract `BaseCollector` and specialized collectors for `SSC`, `Railway (RRB)`, `UPSC`, `Banking (IBPS/SBI)`, and `State PSCs (TNPSC)`.
* **Database-Driven Syllabus & Question Papers**: Subject and topic breakdown with weightage bars and authenticated past year question paper view/download links.
* **Student Personal Dashboard**: Bookmark target examinations, monitor upcoming deadlines watchlist, and track approaching examination dates.
* **Instant Search & Multi-Facet Filtering**: Debounced search across exam name, organization, post, category, status, and timeframe.
* **Authentication**: JWT token authentication with bcrypt password hashing and demo login accounts.

---

## 🛠 Technology Stack

### Backend
* **Language**: Python 3.10+ / 3.13+
* **Framework**: FastAPI (Asynchronous REST API)
* **ORM & Database**: SQLAlchemy 2.0+ with SQLite (Alembic & PostgreSQL migration ready)
* **Validation**: Pydantic v2
* **Security**: PyJWT & Bcrypt password hashing
* **Server**: Uvicorn ASGI

### Frontend
* **Framework**: React 18 / 19 + TypeScript
* **Build Tool**: Vite
* **Styling**: Tailwind CSS + PostCSS
* **Routing**: React Router v6
* **Icons**: Lucide React
* **HTTP Client**: Axios with Bearer token interceptors

---

## 📁 Project Architecture & Structure

```text
two12082026/
├── backend/
│   ├── app/
│   │   ├── collectors/              # Modular source ingestion collectors
│   │   │   ├── base.py              # BaseCollector abstract pipeline interface
│   │   │   ├── ssc.py               # SSC CGL, CHSL, MTS, GD collector
│   │   │   ├── railway.py           # RRB NTPC, Group D, ALP, Tech collector
│   │   │   ├── upsc.py              # UPSC Civil Services, NDA collector
│   │   │   ├── banking.py           # IBPS PO, Clerk, SBI PO collector
│   │   │   └── state_psc.py         # TNPSC Group 1, Group 4 collector
│   │   ├── models/                  # SQLAlchemy ORM models
│   │   │   ├── user.py              # Aspirant & Admin users
│   │   │   ├── category.py          # Exam categories (SSC, Railway, etc.)
│   │   │   ├── exam.py              # Exams, dates, eligibility, and source info
│   │   │   ├── syllabus.py          # Subject syllabus & topic weightage
│   │   │   ├── question_paper.py    # Previous year papers & shift archives
│   │   │   ├── bookmark.py          # User saved exams watchlist
│   │   │   ├── notification.py      # Alerts and notification logs
│   │   │   └── collector_log.py     # Collector execution audit log
│   │   ├── routers/                 # FastAPI REST API endpoints
│   │   │   ├── auth.py              # /api/auth (register, login, me)
│   │   │   ├── categories.py        # /api/categories
│   │   │   ├── exams.py             # /api/exams (listing, details, stats, timeline)
│   │   │   ├── search.py            # /api/search/exams
│   │   │   ├── bookmarks.py         # /api/bookmarks
│   │   │   ├── syllabus.py          # /api/syllabus
│   │   │   ├── question_papers.py   # /api/question-papers
│   │   │   ├── collectors.py        # /api/collectors (status, run, logs)
│   │   │   └── users.py             # /api/users/me/dashboard
│   │   ├── schemas/                 # Pydantic validation & response models
│   │   ├── security/                # JWT and password hashing
│   │   ├── services/                # Business logic & dynamic date calculator
│   │   ├── seeds/                   # Seed data generator
│   │   ├── config.py                # App configuration & settings
│   │   ├── database.py              # Database engine & session
│   │   └── main.py                  # FastAPI application entrypoint
│   ├── tests/                       # Pytest automated test suite
│   ├── requirements.txt             # Python dependencies
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/              # Reusable React components
│   │   │   ├── Navbar.tsx           # Responsive navigation with auth & drawer
│   │   │   ├── Footer.tsx           # Category links & source verification info
│   │   │   ├── ExamCard.tsx         # Exam card with live countdown pill & status
│   │   │   ├── ExamStatusBadge.tsx  # Dynamic status badge with pulsing dot
│   │   │   ├── Countdown.tsx        # Multi-unit live countdown timer
│   │   │   ├── DateTimeline.tsx     # Chronological milestone events timeline
│   │   │   ├── SearchBar.tsx        # Debounced search bar with autocomplete
│   │   │   ├── FilterPanel.tsx      # Multi-facet category, status & sort filter
│   │   │   ├── SubjectCard.tsx      # Interactive syllabus topic breakdown
│   │   │   ├── QuestionPaperCard.tsx# Previous year question paper viewer
│   │   │   ├── SourceInfo.tsx       # Source transparency & confidence card
│   │   │   ├── BookmarkButton.tsx   # Animated heart toggle for watchlists
│   │   │   └── LoadingSkeleton.tsx  # Shimmer skeletons & empty states
│   │   ├── context/
│   │   │   └── AuthContext.tsx      # User auth state provider
│   │   ├── hooks/
│   │   │   ├── useCountdown.ts      # Real-time interval calculation hook
│   │   │   └── useDebounce.ts       # Input debouncing hook
│   │   ├── pages/
│   │   │   ├── Home.tsx             # Hero, metrics, timeline, and categories
│   │   │   ├── Exams.tsx            # Catalog with filters, search & pagination
│   │   │   ├── ExamDetails.tsx      # Complete exam hub (syllabus, papers, dates)
│   │   │   ├── Categories.tsx       # Browse by exam sector
│   │   │   ├── Dashboard.tsx        # Personal watchlist & deadlines tracker
│   │   │   ├── Login.tsx            # Sign in with demo accounts
│   │   │   ├── Register.tsx         # Aspirant account registration
│   │   │   └── AdminCollectors.tsx  # Ingestion runner & audit log UI
│   │   ├── services/
│   │   │   └── api.ts               # Axios client with auth interceptor
│   │   ├── types/
│   │   │   └── index.ts             # TypeScript interfaces
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

---

## ⚡ Quick Start Guide

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Seed initial categories, exams, and collectors
python -m app.seeds.seed_data

# Run the FastAPI server
python -m uvicorn app.main:app --host 127.0.0.1 --port 8008 --reload
```

* API Docs (Swagger UI): `http://127.0.0.1:8008/api/docs`
* API Alternative (ReDoc): `http://127.0.0.1:8008/api/redoc`

### 2. Frontend Setup

```bash
# In a new terminal, navigate to frontend directory
cd frontend

# Install node packages
npm install

# Start Vite dev server
npm run dev -- --host 127.0.0.1 --port 5173
```

* Open your browser at: `http://127.0.0.1:5173`

---

## 🔑 Demo Login Credentials

The seed data provides two pre-configured accounts:

| Role | Email | Password | Purpose |
|---|---|---|---|
| **Aspirant / Student** | `student@examhub.in` | `Student@12345` | Test bookmarks, personalized deadlines watchlist, and countdown widgets |
| **Administrator** | `admin@examhub.in` | `Admin@12345` | Manage exams, categories, and trigger ingestion collectors |

*(A quick-fill button is available on the Login page for one-click access)*

---

## 🤖 Data Ingestion Architecture

The backend implements a **source-based data collection pipeline** rather than noisy search scraping:

```text
Official Web Portals / PDFs (ssc.gov.in, rrbapply.gov.in, upsc.gov.in, ibps.in, tnpsc.gov.in)
                                      ↓
                     1. Fetch (Download official notices)
                                      ↓
                     2. Extract (Parse dates, syllabus, fees)
                                      ↓
                     3. Normalize (Map to ISO dates & defaults)
                                      ↓
                     4. Validate (Verify mandatory attributes)
                                      ↓
                     5. Database Sync & Audit Logging
```

### How to Add a New Source Collector

1. Create a new file in `backend/app/collectors/` (e.g., `kpsc.py`).
2. Inherit from `BaseCollector`:
```python
from app.collectors.base import BaseCollector

class KPSCCollector(BaseCollector):
    name = "KPSC Collector"
    description = "Karnataka PSC Examinations"
    source_name = "KPSC Official Portal"
    source_url = "https://kpsc.kar.nic.in"
    target_category_slug = "state-psc"

    def fetch(self):
        # Fetch from API or web portal
        return [...]

    def extract(self, raw_data):
        # Return structured exam objects
        return raw_data
```
3. Register the collector in `backend/app/collectors/__init__.py`:
```python
REGISTERED_COLLECTORS = {
    ...
    "kpsc": KPSCCollector(),
}
```
4. Trigger the collector via `POST /api/collectors/run/kpsc` or through the **Data Collectors** page in the UI.

---

## 🧪 Running Automated Tests

Run the complete backend test suite:

```bash
cd backend
python -m pytest -v
```

The test suite covers:
* **Authentication**: User registration, login, duplicate email handling, `/me` profile.
* **Exams API**: Listing, search, category filtering, timeline milestones, and statistics.
* **Dynamic Status Engine**: Exact date boundary tests (`APPLICATION_OPEN`, urgent warnings &lt; 2 days, &lt; 7 days, closed applications, announced exam dates, completed exams).
* **Bookmarks**: Toggle, delete, and user dashboard watchlist verification.
* **Collectors**: Registered collector discovery and synchronization pipeline.

---

## 🚀 Future Roadmap

* **Personalized AI Preparation Assistant**: Summarize official notices and suggest personalized topic study calendars.
* **Daily Current Affairs & Quizzes**: Daily GK updates tailored for SSC CGL, UPSC, and Banking exams.
* **Automated Notification Alerts**: Email, SMS, and WhatsApp/Telegram alerts when application forms open or admit cards are released.
* **Mobile Applications**: Flutter or React Native mobile clients utilizing the existing FastAPI backend.
