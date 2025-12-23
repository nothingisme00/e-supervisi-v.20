# E-Supervisi API

Backend API for E-Supervisi v2.0 school supervision management system.

## Tech Stack

- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Authentication**: Better Auth
- **Validation**: Zod
- **File Storage**: Local (with optional S3 support)

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- pnpm/npm/yarn

### Installation

1. Install dependencies:
```bash
cd apps/api
npm install
```

2. Copy environment file and configure:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. Generate database migrations:
```bash
npm run db:generate
```

4. Push migrations to database:
```bash
npm run db:push
```

5. Start development server:
```bash
npm run dev
```

The API will be available at `http://localhost:3001`.

## API Endpoints

### Authentication (`/api/auth/*`)
- `POST /api/auth/sign-in/email` - Login
- `POST /api/auth/sign-up/email` - Register
- `POST /api/auth/sign-out` - Logout
- `GET /api/auth/session` - Get current session

### Users (`/api/users/*`)
- `GET /api/users` - List users (Admin, KepSek)
- `GET /api/users/me` - Get current user
- `GET /api/users/teachers` - List teachers
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user (Admin)

### Subjects (`/api/subjects/*`)
- `GET /api/subjects` - List subjects
- `POST /api/subjects` - Create subject (Admin)
- `PUT /api/subjects/:id` - Update subject (Admin)
- `DELETE /api/subjects/:id` - Delete subject (Admin)

### Levels (`/api/levels/*`)
- `GET /api/levels` - List levels
- `GET /api/levels/categories` - Get categories
- `POST /api/levels` - Create level (Admin)
- `PUT /api/levels/:id` - Update level (Admin)
- `DELETE /api/levels/:id` - Delete level (Admin)

### Supervisions (`/api/supervisions/*`)
- `GET /api/supervisions` - List supervisions
- `GET /api/supervisions/pending` - List pending (KepSek)
- `GET /api/supervisions/:id` - Get supervision details
- `POST /api/supervisions` - Create supervision (Guru)
- `POST /api/supervisions/:id/submit` - Submit for review
- `POST /api/supervisions/:id/review` - Review (KepSek)
- `POST /api/supervisions/:id/request-revision` - Request revision

## Database Schema

Run `npm run db:studio` to open Drizzle Studio and explore the database.

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run db:generate` - Generate migrations
- `npm run db:migrate` - Run migrations
- `npm run db:push` - Push schema to database
- `npm run db:studio` - Open Drizzle Studio
