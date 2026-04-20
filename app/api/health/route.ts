import { NextResponse } from 'next/server';

export async function GET() {
  try {
    if (!process.env.DATABASE_URL) {
      return NextResponse.json(
        { status: 'error', message: 'DATABASE_URL not configured' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      status: 'ok',
      database: 'configured',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Health check failed:', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Health check failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
