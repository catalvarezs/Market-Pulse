import Dashboard from '@/components/dashboard/Dashboard';
import { getLatestIndicators } from '@/lib/clients/mindicador';

// Revalidate the prefetched macro ribbon hourly (ISR).
export const revalidate = 3600;

export default async function Page() {
  // Prefetch indicators server-side for an instant ribbon; the client refreshes
  // the rest (stocks, status) after hydration.
  const initialIndicators = await getLatestIndicators().catch(() => []);
  return <Dashboard initialIndicators={initialIndicators} />;
}
