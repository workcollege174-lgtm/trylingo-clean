import { NextResponse } from 'next/server';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '@/db/schema';
import { eq } from 'drizzle-orm';

async function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL not configured');
  }
  return drizzle(process.env.DATABASE_URL, { schema });
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const languageId = url.searchParams.get('languageId');

    if (!languageId) {
      return NextResponse.json(
        { error: 'Missing languageId parameter' },
        { status: 400 }
      );
    }

    const db = await getDb();
    const lessons = await db.query.lessons.findMany({
      where: eq(schema.lessons.languageId, parseInt(languageId)),
    });

    return NextResponse.json({ lessons });
  } catch (error) {
    console.error('Failed to fetch lessons:', error);
    return NextResponse.json(
      { error: 'Failed to fetch lessons' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { languageId, title, description, order } = body;

    if (!languageId || !title || order === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: languageId, title, order' },
        { status: 400 }
      );
    }

    const db = await getDb();
    const newLesson = await db
      .insert(schema.lessons)
      .values({ languageId, title, description, order })
      .returning();

    return NextResponse.json(
      { lesson: newLesson[0], message: 'Lesson created' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Failed to create lesson:', error);
    return NextResponse.json(
      { error: 'Failed to create lesson' },
      { status: 500 }
    );
  }
}
