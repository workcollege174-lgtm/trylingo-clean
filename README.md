# 🚀 TryLingo - Language Learning Platform

A modern language learning application built with **Next.js 16**, **TypeScript**, **Drizzle ORM**, and **Neon serverless PostgreSQL**.

Master a new language, one lesson at a time.

## ✨ Features

- 🌍 **Multi-language Support** - Add and manage multiple languages
- 📚 **Lesson Management** - Organize lessons with exercises
- 📊 **Progress Tracking** - Track user progress and statistics
- 🎯 **Exercise Types** - Multiple-choice, translation, listening exercises
- 💾 **Serverless Database** - PostgreSQL via Neon (free tier available)
- ⚡ **Modern Stack** - Next.js 16 with Turbopack, React 19, TypeScript
- 🎨 **Beautiful UI** - Tailwind CSS v4 with animations

## 🚀 Quick Start

See **[SETUP.md](./SETUP.md)** for complete setup instructions.

### Prerequisites
- Node.js 18+
- Neon account (free at https://neon.tech)

### Basic Setup
```bash
# Install dependencies
npm install

# Copy and configure environment
cp .env.local.example .env.local
# Edit .env.local and add your Neon DATABASE_URL

# Run development server
npm run dev

# Open http://localhost:3000
```

## 📋 Project Structure

```
├── app/
│   ├── api/              # API routes (health, languages, lessons)
│   └── page.tsx          # Home page
├── db/
│   ├── schema.ts         # Database schema (Drizzle ORM)
│   └── client.ts         # Database client
├── SETUP.md              # Complete setup guide
└── drizzle.config.ts     # Drizzle configuration
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Database health check |
| GET | `/api/languages` | List all languages |
| POST | `/api/languages` | Create a language |
| GET | `/api/lessons?languageId=1` | Get lessons by language |
| POST | `/api/lessons` | Create a lesson |

See [SETUP.md](./SETUP.md#-api-endpoints) for request/response examples.

## 🛠️ Available Scripts

```bash
npm run dev              # Start development server
npm run build            # Build for production
npm start               # Start production server
npm run lint            # Run ESLint
npm run db:push         # Push schema to database
npm run db:studio       # Open Drizzle Studio (visual DB management)
npm run db:generate     # Generate migrations
npm run db:migrate      # Run migrations
```

## 🗄️ Database

The project uses **Drizzle ORM** with **Neon serverless PostgreSQL**.

### Schema Overview
- **users** - User accounts and authentication
- **languages** - Available languages to learn
- **lessons** - Lessons within each language
- **exercises** - Individual exercises/questions
- **user_progress** - Track user lesson completion
- **user_stats** - Aggregate user statistics

## 🌐 Technology Stack

- **Next.js 16.2.4** - React framework with Turbopack
- **React 19.2.4** - UI library
- **TypeScript 5** - Type safety
- **Drizzle ORM 0.45.2** - SQL ORM with excellent types
- **PostgreSQL (Neon)** - Serverless database
- **Tailwind CSS 4** - Utility-first styling
- **ESLint 9** - Code linting

## 📊 Build Status

✅ **All systems operational**
- Build: Passing
- Linting: Passing  
- Types: Passing
- Dependencies: Installed

## 📚 Documentation

- **[SETUP.md](./SETUP.md)** - Complete setup & configuration guide
- **[Drizzle ORM Docs](https://orm.drizzle.team)** - Database ORM documentation
- **[Next.js Docs](https://nextjs.org/docs)** - Framework documentation
- **[Neon Docs](https://neon.tech/docs)** - Database documentation

## 🚀 Next Steps

1. **Setup Database** - Configure `.env.local` and run `npm run db:push`
2. **Add Sample Data** - Use API endpoints to add languages and lessons
3. **Build Features** - Create exercise UI and submission system
4. **Add Authentication** - Implement user signup/login
5. **Deploy** - Deploy to Vercel or your hosting platform

## 📖 Learning Resources

- [Next.js Learning Path](https://nextjs.org/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Drizzle ORM Tutorial](https://orm.drizzle.team/learn)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 📝 License

MIT

## 🤝 Support

For issues or questions:
1. Check [SETUP.md](./SETUP.md#-troubleshooting)
2. Review the API documentation
3. Check the browser console for errors

---

**Made with ❤️ using Next.js, TypeScript, and modern web technologies**
