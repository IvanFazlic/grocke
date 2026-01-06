# GAS Motorsport - Next.js Application

## Setup

This Next.js application connects directly to PostgreSQL using built-in API routes (no Flask needed).

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Create/edit `.env.local`:
```env
PGHOST=caboose.proxy.rlwy.net
PGPORT=34539
PGDATABASE=railway
PGUSER=postgres
PGPASSWORD=your_password
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Access Application
```
http://localhost:3000
```

## Architecture

```
Frontend (React) ← Next.js API Routes ← PostgreSQL Database
                   (Server-side)
```

### API Routes (Server-side)
- `/api/makes` - Get all makes
- `/api/models/[makeId]` - Get models for a make
- `/api/generations/[modelId]` - Get generations for a model
- `/api/engines/[generationId]` - Get engines for a generation
- `/api/car-details/[engineId]` - Get car details

All API routes run on the Next.js server and connect directly to PostgreSQL.

## Tech Stack
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **pg** - PostgreSQL client
- **Railway PostgreSQL** - Database

## No Flask Required!
This app uses Next.js API routes instead of a separate Flask server. Everything runs in one process.

