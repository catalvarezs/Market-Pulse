import { NextResponse } from 'next/server';
import { getIpsaIndex, getUniverseQuotes } from '@/lib/clients/yahoo';

/** IPSA index + curated universe quotes (Yahoo Finance, no credentials). */
export async function GET() {
  try {
    const [ipsa, stocks] = await Promise.all([
      getIpsaIndex().catch(() => null),
      getUniverseQuotes(),
    ]);

    return NextResponse.json({ ipsa, stocks });
  } catch (err) {
    console.error('GET /api/stocks failed:', err);
    return NextResponse.json(
      { error: 'No se pudieron obtener las cotizaciones de acciones.' },
      { status: 502 },
    );
  }
}
