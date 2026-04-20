import { pgTable, text, serial, timestamp, integer, boolean, varchar } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  username: varchar('username', { length: 100 }).unique().notNull(),
  password: varchar('password', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const languages = pgTable('languages', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).unique().notNull(),
  code: varchar('code', { length: 10 }).unique().notNull(),
  description: text('description'),
  level: varchar('level', { length: 20 }).default('beginner'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const lessons = pgTable('lessons', {
  id: serial('id').primaryKey(),
  languageId: integer('language_id').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  order: integer('order').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const exercises = pgTable('exercises', {
  id: serial('id').primaryKey(),
  lessonId: integer('lesson_id').notNull(),
  question: text('question').notNull(),
  questionType: varchar('question_type', { length: 50 }).notNull(), // 'multiple-choice', 'translation', 'listening'
  content: text('content'), // Additional content (e.g., image URL, audio URL)
  options: text('options'), // JSON string for multiple choice options
  correctAnswer: text('correct_answer').notNull(),
  points: integer('points').default(10),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const userProgress = pgTable('user_progress', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').notNull(),
  lessonId: integer('lesson_id').notNull(),
  completed: boolean('completed').default(false),
  correctAnswers: integer('correct_answers').default(0),
  totalAnswers: integer('total_answers').default(0),
  completedAt: timestamp('completed_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const userStats = pgTable('user_stats', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').unique().notNull(),
  totalPoints: integer('total_points').default(0),
  lessonsCompleted: integer('lessons_completed').default(0),
  currentStreak: integer('current_streak').default(0),
  lastActivityAt: timestamp('last_activity_at'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
