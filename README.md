# Bright LMS Portal

Basic LMS portal for internship task with essential pages and working flow:

- Home Page
- Student Login Page
- Student Dashboard Course Listing Page
- Course Detail Page

Functional flow implemented:

1. User opens LMS home page
2. User logs in as student
3. After login, dashboard opens
4. Dashboard shows list of courses
5. Clicking any course opens course detail page

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS, shadcn/ui
- Backend: Node.js, Express.js
- Database: MySQL
- Auth: JWT-based login flow

## Project Structure

- `frontend/src/` → frontend application
- `backend/src/` → Express + MySQL API
- `backend/schema.sql` → DB schema + seed data

## Setup Instructions

### Option A) Run with Docker (recommended)

Prerequisite: Docker Desktop installed and running.

From project root:

```sh
docker compose up --build
```

This starts:

- Frontend on `http://localhost:5173`
- Backend API on `http://localhost:5000`
- MySQL on `localhost:3306` (database auto-initialized from `backend/schema.sql`)

Stop everything with `Ctrl + C`, then:

```sh
docker compose down
```

To also remove DB data:

```sh
docker compose down -v
```

### 1) Install dependencies

```sh
cd frontend
npm install

cd ../backend
npm install
```

### 2) Configure environment files (non-Docker)

Create `backend/.env` from `backend/.env.example` and update your MySQL credentials.

Create `frontend/.env` from `frontend/.env.example` for frontend API URL.

### 3) Initialize MySQL database (non-Docker)

Run:

```sql
source backend/schema.sql;
```

Or import the file via your MySQL client.

### 4) Run API server (non-Docker)

```sh
cd backend
npm run dev
```

### 5) Run frontend (non-Docker)

```sh
cd frontend
npm run dev
```

Frontend runs on `http://localhost:5173` and API on `http://localhost:5000`.

## Demo Login

- Email: `student1@example.com`
- Password: `password123`

## Admin Login

- Route: `/admin/login`
- Email: `admin@xyzonlms.com`
- Password: `admin123`

Admins can add new courses from `/admin/dashboard`.

## API Endpoints

- `POST /api/auth/login`
- `GET /api/courses`
- `GET /api/courses/:id`
