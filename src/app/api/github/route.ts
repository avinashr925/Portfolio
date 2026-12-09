import { NextResponse } from 'next/server';
import { gitHubService } from '@/lib/github';

export async function GET() {
  const summary = await gitHubService.fetchActivity();
  return NextResponse.json(summary, {
    status: 200,
    headers: {
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
