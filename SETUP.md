# TryLingo - Language Learning Platform

A modern language learning application built with Next.js, TypeScript, Drizzle ORM, and Neon serverless PostgreSQL.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Neon account (free tier available at https://neon.tech)

### Installation

1. **Clone or set up the project**
```bash
cd trylingo-clean
npm install
```

2. **Configure database**
```bash
# Copy the example env file
cp .env.local.example .env.local

# Edit .env.local and add your Neon database URL
# Get it from: https://console.neon.tech
DATABASE_URL=postgresql://[user]:[password]@[host]/[database]?sslmode=require
```

3. **Run development server**
```bash
npm run dev
```
Open http://localhost:3000 in your browser.

## 📋 Project Structure

```
trylingo-clean/
├── app/
│   ├── api/
│   │   ├── health/          # Database health check endpoint
│   │   ├── languages/       # Language management endpoints
│   │   └── lessons/         # Lesson management endpoints
│   ├── page.tsx             # Home page with language selection UI
│   └── layout.tsx           # Root layout
├── db/
│   ├── schema.ts            # Drizzle ORM database schema
│   ├── client.ts            # Database client configuration
│   └── migrations/          # Auto-generated migrations (when using drizzle-kit)
├── public/                  # Static assets
├── .env.local.example       # Environment configuration template
├── drizzle.config.ts        # Drizzle ORM configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies
```

## 🗄️ Database Schema

### Tables

**users**
- `id` (serial, primary key)
- `email` (varchar, unique)
- `username` (varchar, unique)
- `password` (varchar)
- `created_at`, `updated_at` (timestamps)

**languages**
- `id` (serial, primary key)
- `name` (varchar, unique) - e.g., "Spanish", "French"
- `code` (varchar, unique) - e.g., "es", "fr"
- `description` (text)
- `level` (varchar) - beginner, intermediate, advanced
- `created_at` (timestamp)

**lessons**
- `id` (serial, primary key)
- `language_id` (integer, foreign key)
- `title` (varchar)
- `description` (text)
- `order` (integer) - lesson sequence
- `created_at` (timestamp)

**exercises**
- `id` (serial, primary key)
- `lesson_id` (integer, foreign key)
- `question` (text)
- `question_type` (varchar) - "multiple-choice", "translation", "listening"
- `content` (text) - image/audio URL
- `options` (text) - JSON string for choices
- `correct_answer` (text)
- `points` (integer) - points awarded
- `created_at` (timestamp)

**user_progress**
- `id` (serial, primary key)
- `user_id` (integer, foreign key)
- `lesson_id` (integer, foreign key)
- `completed` (boolean)
- `correct_answers` (integer)
- `total_answers` (integer)
- `completed_at` (timestamp)
- `created_at`, `updated_at` (timestamps)

**user_stats**
- `id` (serial, primary key)
- `user_id` (integer, unique, foreign key)
- `total_points` (integer)
- `lessons_completed` (integer)
- `current_streak` (integer)
- `last_activity_at` (timestamp)
- `updated_at` (timestamp)

## 🔌 API Endpoints

### Health Check
```bash
GET /api/health
```
Response:
```json
{
  "status": "ok",
  "database": "configured",
  "timestamp": "2024-04-20T03:27:40.187Z"
}
```

### Languages

**List all languages**
```bash
GET /api/languages
```
Response:
```json
{
  "languages": [
    {
      "id": 1,
      "name": "Spanish",
      "code": "es",
      "description": "Learn Spanish basics",
      "level": "beginner",
      "created_at": "2024-04-20T03:27:40.187Z"
    }
  ]
}
```

**Create a language**
```bash
POST /api/languages
Content-Type: application/json

{
  "name": "French",
  "code": "fr",
  "description": "Learn French",
  "level": "beginner"
}
```

### Lessons

**Get lessons for a language**
```bash
GET /api/lessons?languageId=1
```
Response:
```json
{
  "lessons": [
    {
      "id": 1,
      "language_id": 1,
      "title": "Greetings",
      "description": "Learn common greetings",
      "order": 1,
      "created_at": "2024-04-20T03:27:40.187Z"
    }
  ]
}
```

**Create a lesson**
```bash
POST /api/lessons
Content-Type: application/json

{
  "language_id": 1,
  "title": "Greetings",
  "description": "Learn common greetings",
  "order": 1
}
```

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start dev server on http://localhost:3000

# Production
npm run build        # Build for production
npm start           # Start production server

# Code Quality
npm run lint        # Run ESLint

# Database Management
npm run db:generate # Generate schema migrations
npm run db:migrate  # Run migrations
npm run db:push     # Push schema to database (simpler than migrate)
npm run db:studio   # Open Drizzle Studio for visual database management
```

## 🌐 Frontend Features

### Home Page
- **Language Selection**: Browse available languages
- **Language Details**: View language description and difficulty level
- **Start Learning**: Begin lessons for selected language
- **API Documentation**: Quick reference to available endpoints

### UI Components
- Responsive design with Tailwind CSS v4
- Gradient background with glassmorphism effects
- Hover animations and transitions
- Mobile-friendly grid layout

## 🔧 Technology Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16.2.4 |
| **Runtime** | React 19.2.4 |
| **Language** | TypeScript 5 |
| **ORM** | Drizzle ORM 0.45.2 |
| **Database** | PostgreSQL (Neon serverless) |
| **Styling** | Tailwind CSS 4 |
| **Linting** | ESLint 9 |
| **Bundler** | Turbopack |

## 📊 Development Workflow

### Setting Up the Database

1. **Create tables** (first time setup):
```bash
npm run db:push
```

2. **View your database** visually:
```bash
npm run db:studio
```

3. **Make schema changes**:
   - Edit `db/schema.ts`
   - Run `npm run db:push` to apply changes

### Adding Sample Data

You can insert sample data via the API:

```bash
# Add a language
curl -X POST http://localhost:3000/api/languages \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Spanish",
    "code": "es",
    "description": "Learn Spanish",
    "level": "beginner"
  }'

# Add a lesson (use language_id from response above)
curl -X POST http://localhost:3000/api/lessons \
  -H "Content-Type: application/json" \
  -d '{
    "language_id": 1,
    "title": "Greetings",
    "description": "Learn common greetings",
    "order": 1
  }'
```

## 🚀 Deployment

### Recommended Deployment Platforms
- **Vercel** (built by Next.js creators) - recommended for fastest setup
- **Netlify**
- **AWS Amplify**
- **Railway**
- **Render**

### Pre-deployment Checklist
- [ ] Set `DATABASE_URL` in production environment
- [ ] Run `npm run build` locally to verify build success
- [ ] Run `npm run lint` to check code quality
- [ ] Test API endpoints work with your database
- [ ] Configure CORS if needed for API access

## 🔐 Environment Variables

**Required:**
- `DATABASE_URL` - PostgreSQL connection string from Neon

**Optional (can be added later):**
- `NEXT_PUBLIC_API_URL` - Public API URL (for CORS)
- `JWT_SECRET` - For authentication tokens (when adding auth)

## 📚 Next Steps

1. **Database Setup**: Connect your Neon database and run `npm run db:push`
2. **Add Sample Data**: Use the API endpoints to add languages and lessons
3. **Build Lessons UI**: Create components to display exercises and handle submissions
4. **Add User Authentication**: Implement signup/login for lesson progress tracking
5. **Exercise System**: Build the exercise submission and grading system
6. **Progress Tracking**: Implement streak system and stats dashboard

## 🐛 Troubleshooting

**Issue: "DATABASE_URL not configured"**
- Solution: Make sure `.env.local` exists and contains your Neon connection string

**Issue: Build fails with TypeScript errors**
- Solution: Run `npm run lint` and fix any reported issues

**Issue: Database connection timeout**
- Solution: Check your Neon project is active and connection string is correct

**Issue: API returns 500 errors**
- Solution: Check the browser console and server logs for detailed error messages

## 📖 Useful Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Drizzle ORM Docs](https://orm.drizzle.team)
- [Neon Documentation](https://neon.tech/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📝 License

MIT

## 🤝 Contributing

Contributions welcome! This is an educational project.

---

**Status**: ✅ Foundation Complete
- Database schema defined
- API endpoints ready
- Frontend UI initialized
- Build & lint passing
