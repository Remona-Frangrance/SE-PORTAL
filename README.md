# SE-PORTAL

GMIU **Software Engineering (`BET1CE12303`) Learning & Management Portal** built with Next.js 14 (App Router), Tailwind CSS, and Prisma (PostgreSQL / Neon).

## Key Features

- **Faculty Portal (`/faculty`)**:
  - **Course Showcase (A–Z)** (`/faculty/course-file/showcase`): Read-only 4-column visual PDF showcase splitting the official A–Z Course File into section PDFs (`public/course-file/sections/*.pdf`).
  - **Course File Management** (`/faculty/course-file`): Live A–Z Course File documentation manager and previews.
  - **Chapter PDFs & Materials** (`/faculty/materials`): Upload Unit/Chapter PDFs and study resources for students.
  - **Units & Sessions, Micro Session Plans, Labs, ALAs, Quizzes, Doubts, Running Case, Student Management**.
- **Student Portal (`/student`)**:
  - Self-registration at `/register` (students choose their own password; enrollment number checked against faculty roster or student sign-up).
  - View **Chapter PDFs & Materials** (`/student/materials`) and inline PDFs per session (`/student/sessions/[id]`).
  - Submit Practicals, ALAs, Exit Tickets & Quizzes, Doubts, and view Running Case updates.
  - Course File (A–Z) is strictly faculty-only and hidden from the student portal.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your PostgreSQL (`DATABASE_URL`, `DIRECT_URL`) and `AUTH_SECRET` values.
3. Generate Prisma client and sync schema:
   ```bash
   npx prisma generate
   npx prisma db push
   npm run db:seed
   ```
4. Run development server:
   ```bash
   npm run dev
   ```

## Deploying Live (Vercel + Neon PostgreSQL)

1. Push this repository to GitHub (`main`).
2. Go to [Vercel New Project](https://vercel.com/new) and import `Remona-Frangrance/SE-PORTAL`.
3. Add Environment Variables from `.env`:
   - `DATABASE_URL`
   - `DIRECT_URL`
   - `AUTH_SECRET`
4. Keep the default build command (`npm run build` runs `prisma generate && next build`) and deploy.

> **Note on Runtime PDF Uploads**: Static Course File PDFs under `public/course-file/` deploy directly with Vercel. Runtime Faculty PDF uploads written to local `uploads/materials/` require persistent storage (e.g. a VPS/Node server, Railway, Render, or wiring Vercel Blob / Supabase Storage for serverless deployments).
