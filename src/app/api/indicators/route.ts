import { NextResponse } from 'next/server';
import { getIndicatorSeries, getLatestIndicators } from '@/lib/clients/mindicador';

/**
 * Macro indicators for the ribbon, plus recent series for two trend-critical
 * Chilean drivers (USD/CLP and copper). No credentials required.
 */
export async function GET() {
  try {
    const [indicators, dolar, cobre] = await Promise.all([
      getLatestIndicators(),
      getIndicatorSeries('dolar').catch(() => null),
      getIndicatorSeries('libra_cobre').catch(() => null),
    ]);

    return NextResponse.json({ indicators, series: { dolar, libra_cobre: cobre } });
  } catch (err) {
    console.error('GET /api/indicators failed:', err);
    return NextResponse.json(
      { error: 'No se pudieron obtener los indicadores económicos.' },
      { status: 502 },
    );
  }
}
