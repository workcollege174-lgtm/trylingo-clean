import { NextResponse } from 'next/server';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from '@/db/schema';

async function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL not configured');
  }
  return drizzle(process.env.DATABASE_URL, { schema });
}

export async function GET() {
  try {
    const db = await getDb();
    const languages = await db.query.languages.findMany();
    return NextResponse.json({ languages });
  } catch (error) {
    console.error('Failed to fetch languages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch languages' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, code, description, level } = body;

    if (!name || !code) {
      return NextResponse.json(
        { error: 'Missing required fields: name, code' },
        { status: 400 }
      );
    }

    const db = await getDb();
    const newLanguage = await db
      .insert(schema.languages)
      .values({ name, code, description, level: level || 'beginner' })
      .returning();

    return NextResponse.json(
      { language: newLanguage[0], message: 'Language created' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Failed to create language:', error);
    return NextResponse.json(
      { error: 'Failed to create language' },
      { status: 500 }
    );
  }
}
