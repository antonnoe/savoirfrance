import { NextResponse } from 'next/server';
import { getDepot } from '../../lib/depot';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const result = await getDepot();
  return NextResponse.json(result, { status: result.ok ? 200 : 503, headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600', 'Access-Control-Allow-Origin': '*' } });
}
