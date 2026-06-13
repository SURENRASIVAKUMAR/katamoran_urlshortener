# Shortly - URL Shortener with Analytics

![Shortly Demo](/demo-placeholder.png)

This project is a part of a hackathon run by https://katomaran.com.

## Project Overview

Shortly is a production-ready full-stack URL shortener application. It allows authenticated users to create short URLs with custom aliases, track extensive analytics (clicks, geolocation, browsers, devices), and manage their URLs via a modern, glassmorphic dashboard.

## Features

- **Authentication**: JWT-based secure signup and login.
- **URL Management**: Shorten long URLs, use custom aliases, and generate QR codes.
- **Advanced Analytics**: Track clicks, referrers, browsers, operating systems, and device types.
- **Dashboard**: A beautiful, modern interface to view and manage links.
- **Security**: Rate limiting, helmet protection, encrypted passwords.

## Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS, Recharts, Lucide React Icons.
- **Backend**: Node.js, Express.js.
- **Database**: PostgreSQL, Prisma ORM.

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- PostgreSQL (or use the provided Docker Compose)

### Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   npm install
   ```
2. Configure `.env`:
   ```env
   PORT=5000
   DATABASE_URL="postgresql://user:password@localhost:5432/shortly?schema=public"
   JWT_SECRET="your_secret_key"
   FRONTEND_URL="http://localhost:5173"
   ```
3. Generate Prisma and migrate:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the `frontend/` directory:
   ```bash
   cd frontend
   npm install
   ```
2. Start the Vite server:
   ```bash
   npm run dev
   ```

## Architecture Diagram

```mermaid
graph TD
    Client[React Frontend] -->|HTTPS Requests| API[Express Backend API]
    API -->|Validates/Authenticates| Middleware[Auth/Validation Middleware]
    Middleware -->|Reads/Writes| ORM[Prisma ORM]
    ORM -->|Queries| DB[(PostgreSQL)]
    Client -->|Redirects/:shortCode| API
```

## Screenshots

*(Add screenshots of the Dashboard, Analytics, and Landing pages here)*

## AI Planning Document

An implementation plan is included in the `.gemini/antigravity-ide/brain/...` artifacts folder tracking all decision-making and requirements matching.
