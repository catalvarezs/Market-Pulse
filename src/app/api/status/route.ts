import { NextResponse } from 'next/server';
import { features } from '@/lib/config/env';

/** Reports which credential-gated features are active, so the UI can guide setup. */
export function GET() {
  return NextResponse.json({ ai: features.ai, bcentral: features.bcentral });
}
