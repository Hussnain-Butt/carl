# Cashflow Harlem — Artist Landing Page

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=white)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=flat&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-unspecified-lightgrey)](#license)

A single-page marketing/portfolio website for **Cashflow Harlem**, a rapper, poet, and storyteller. The site presents an artist bio, a music and video showcase, merchandise and digital-product listings, a poetry/book collection, and booking/contact forms. It is a **React** single-page application paired with a starter **FastAPI + MongoDB** backend service.

## Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Current Limitations](#current-limitations)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Testing](#testing)
- [License](#license)

## Tech Stack

**Frontend** (`frontend/`)
- React 19 with React Router v7
- Create React App tooling, configured via [CRACO](https://craco.js.org/)
- Tailwind CSS (+ `tailwindcss-animate`)
- [shadcn/ui](https://ui.shadcn.com/) component set built on Radix UI primitives (accordion, dialog, dropdown, tabs, toast, carousel, etc.)
- React Hook Form + Zod for form state and validation
- Lucide React icons, date-fns, Embla Carousel, Sonner (toast notifications)
- Package manager: Yarn

**Backend** (`backend/`)
- FastAPI (Python)
- Motor (async MongoDB driver) + PyMongo
- Pydantic data models
- python-dotenv for environment configuration
- CORS middleware enabled for cross-origin requests
- Dev/test tooling available: pytest, black, isort, flake8, mypy

**Database**
- MongoDB, connected via the `MONGO_URL` / `DB_NAME` environment variables

## Project Structure

```
carl/
├── backend/
│   ├── server.py           # FastAPI app: health check + example status-log endpoints
│   ├── requirements.txt    # Python dependencies
│   └── .env                # MONGO_URL, DB_NAME (not committed with real values)
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CashflowLanding.jsx   # Main landing page (single route)
│   │   │   └── ui/                   # shadcn/ui component library
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── mock.js         # Placeholder artist, music, product, and content data
│   │   └── App.js          # Router entry point
│   ├── package.json
│   └── .env                 # REACT_APP_BACKEND_URL, WDS_SOCKET_PORT
├── tests/                   # Reserved for backend tests (currently a package stub)
└── test_result.md           # Agent-testing protocol/log (see Notes below)
```

## Features

The landing page (`CashflowLanding.jsx`) is organized into the following sections:

- **Hero** and **About/bio** with headline stats (years active, performances, tracks released, cities performed)
- **Music** — a track listing (title, duration, featured flag)
- **Videos** — a video showcase listing
- **Merch store** — apparel, accessories, and print listings grouped by category
- **Digital products** — track packs, behind-the-scenes footage, audio collections, wallpaper bundles
- **Books** — a poetry/book collection listing (title, format, page count, description)
- **Consultation / booking form** — captures name, email, service, preferred date, and message
- **Contact form** — captures name, email, subject, and message
- **Social links** — placeholders for Instagram, Twitter/X, TikTok, YouTube, Spotify, and Apple Music

## Current Limitations

This repository is at an early, front-end-focused stage. To keep this README accurate:

- All artist, music, merch, and product content is **placeholder/mock data** defined in `frontend/src/mock.js` — it is not sourced from the backend or a CMS.
- The **contact and consultation forms are client-side only**: on submit they log to the browser console and show a confirmation `alert()`. They are not yet wired to the backend or any email/storage service.
- The **backend currently exposes only its starter endpoints** (`GET /api/`, `POST /api/status`, `GET /api/status`), used to verify FastAPI ↔ MongoDB connectivity. It is not yet integrated with the frontend above.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+ and [Yarn](https://yarnpkg.com/)
- [Python](https://www.python.org/) 3.9+
- A running [MongoDB](https://www.mongodb.com/) instance (local or hosted)

### 1. Clone the repository

```bash
git clone https://github.com/Hussnain-Butt/carl.git
cd carl
```

### 2. Backend setup

```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file in `backend/` with:

```
MONGO_URL=<your-mongodb-connection-string>
DB_NAME=<your-database-name>
```

Run the API:

```bash
uvicorn server:app --reload
```

The API is served at `http://localhost:8000`, with routes mounted under `/api`.

### 3. Frontend setup

```bash
cd frontend
yarn install
```

Create a `.env` file in `frontend/` with:

```
REACT_APP_BACKEND_URL=http://localhost:8000
WDS_SOCKET_PORT=0
```

Run the development server:

```bash
yarn start
```

The app is served at `http://localhost:3000`.

## Available Scripts

Run from `frontend/`:

| Command | Description |
|---|---|
| `yarn start` | Runs the app in development mode (via CRACO) |
| `yarn build` | Builds the app for production into `build/` |
| `yarn test` | Runs the CRA/Jest test suite (via CRACO) |

## Testing

The backend's `requirements.txt` includes `pytest`, `black`, `isort`, `flake8`, and `mypy`, and a top-level `tests/` package exists for backend tests, but it currently only contains an empty `__init__.py` — no test cases have been written yet.

## Notes

This project was scaffolded with the [Emergent.sh](https://app.emergent.sh) app builder (see `.emergent/emergent.yml`). `test_result.md` is Emergent's agent-testing protocol log, kept in the repository for tooling compatibility.

## License

No license file is currently included in this repository. All rights reserved by the repository owner unless a license is added.
