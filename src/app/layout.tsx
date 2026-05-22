import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MarketPulse CL — Inteligencia de inversiones para Chile',
  description:
    'Conecta tendencias económicas y noticias globales con su impacto en tus fondos Fintual y acciones del IPSA. Predicciones asistidas por IA, enfocadas en Chile.',
  icons: { icon: '/icon.svg' },
  openGraph: {
    title: 'MarketPulse CL',
    description:
      'Inteligencia de inversiones para Chile: macroeconomía, noticias y predicciones de mercado asistidas por IA.',
    type: 'website',
    locale: 'es_CL',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
