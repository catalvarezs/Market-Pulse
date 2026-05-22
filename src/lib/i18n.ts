export type Language = 'es' | 'en';

const es = {
  appName: 'MarketPulse CL',
  tagline: 'Inteligencia de inversiones para Chile',
  live: 'EN VIVO',

  macroTitle: 'Pulso macro de Chile',
  macroSubtitle: 'Indicadores clave (Banco Central / mindicador.cl)',

  marketTitle: 'Mercado IPSA',
  topGainers: 'Mayores alzas',
  topLosers: 'Mayores bajas',
  noStocks: 'No se pudieron cargar las cotizaciones.',

  holdingsTitle: 'Tu portafolio',
  holdingsHint: 'Ingresa tus fondos Fintual y acciones. Se guarda solo en tu navegador.',
  addFund: 'Agregar fondo',
  addStock: 'Agregar acción',
  amountClp: 'Monto (CLP)',
  add: 'Agregar',
  remove: 'Quitar',
  emptyHoldings: 'Aún no agregas instrumentos.',
  totalInvested: 'Total invertido',
  selectFund: 'Selecciona un fondo',
  selectStock: 'Selecciona una acción',

  analyze: 'Analizar mercado',
  analyzing: 'Analizando…',
  reanalyze: 'Volver a analizar',

  outlookTitle: 'Panorama macro',
  keyDrivers: 'Motores clave',
  regime: {
    expansion: 'Expansión',
    slowdown: 'Desaceleración',
    contraction: 'Contracción',
    recovery: 'Recuperación',
    mixed: 'Mixto',
  },

  predictionsTitle: 'Predicciones',
  predictionsSubtitle: 'Instrumentos con mayor probabilidad de moverse',
  confidence: 'Confianza',
  horizon: 'Horizonte',
  risk: 'Riesgo',
  sector: 'Sector',
  direction: { bullish: 'Al alza', bearish: 'A la baja', neutral: 'Neutral' },
  horizonLabel: { short: 'Corto plazo', medium: 'Mediano plazo', long: 'Largo plazo' },

  eventsTitle: 'Noticias e impacto',
  eventsSubtitle: 'Qué está pasando en el mundo y cómo te afecta',
  affects: 'Afecta a',
  impactedSectors: 'Sectores',
  magnitude: 'Impacto',
  readSource: 'Ver fuente',

  portfolioImpactTitle: 'Impacto en tu portafolio',
  recommendations: 'Consideraciones',
  outlook: { favorable: 'Favorable', neutral: 'Neutral', adverse: 'Adverso' },

  waitingTitle: 'Listo para analizar',
  waitingDesc:
    'Carga tu portafolio (opcional) y presiona “Analizar mercado” para conectar la coyuntura económica con tus inversiones.',

  aiDisabledTitle: 'IA no configurada',
  aiDisabledDesc:
    'Agrega tu GEMINI_API_KEY en .env.local y reinicia para activar el análisis y las predicciones. Los indicadores y cotizaciones funcionan sin clave.',
  errorAnalysis: 'No se pudo generar el análisis. Intenta nuevamente.',
  errorGeneric: 'Ocurrió un error. Intenta más tarde.',
  disclaimerShort: 'No es asesoría financiera.',
  updated: 'Actualizado',
};

type Dict = typeof es;

const en: Dict = {
  appName: 'MarketPulse CL',
  tagline: 'Investment intelligence for Chile',
  live: 'LIVE',

  macroTitle: "Chile's macro pulse",
  macroSubtitle: 'Key indicators (Central Bank / mindicador.cl)',

  marketTitle: 'IPSA market',
  topGainers: 'Top gainers',
  topLosers: 'Top losers',
  noStocks: 'Could not load quotes.',

  holdingsTitle: 'Your portfolio',
  holdingsHint: 'Add your Fintual funds and stocks. Stored only in your browser.',
  addFund: 'Add fund',
  addStock: 'Add stock',
  amountClp: 'Amount (CLP)',
  add: 'Add',
  remove: 'Remove',
  emptyHoldings: 'No instruments added yet.',
  totalInvested: 'Total invested',
  selectFund: 'Select a fund',
  selectStock: 'Select a stock',

  analyze: 'Analyze market',
  analyzing: 'Analyzing…',
  reanalyze: 'Re-analyze',

  outlookTitle: 'Macro outlook',
  keyDrivers: 'Key drivers',
  regime: {
    expansion: 'Expansion',
    slowdown: 'Slowdown',
    contraction: 'Contraction',
    recovery: 'Recovery',
    mixed: 'Mixed',
  },

  predictionsTitle: 'Predictions',
  predictionsSubtitle: 'Instruments most likely to move',
  confidence: 'Confidence',
  horizon: 'Horizon',
  risk: 'Risk',
  sector: 'Sector',
  direction: { bullish: 'Bullish', bearish: 'Bearish', neutral: 'Neutral' },
  horizonLabel: { short: 'Short term', medium: 'Medium term', long: 'Long term' },

  eventsTitle: 'News & impact',
  eventsSubtitle: "What's happening in the world and how it affects you",
  affects: 'Affects',
  impactedSectors: 'Sectors',
  magnitude: 'Impact',
  readSource: 'View source',

  portfolioImpactTitle: 'Impact on your portfolio',
  recommendations: 'Considerations',
  outlook: { favorable: 'Favorable', neutral: 'Neutral', adverse: 'Adverse' },

  waitingTitle: 'Ready to analyze',
  waitingDesc:
    'Load your portfolio (optional) and hit “Analyze market” to connect the economy with your investments.',

  aiDisabledTitle: 'AI not configured',
  aiDisabledDesc:
    'Add your GEMINI_API_KEY to .env.local and restart to enable analysis and predictions. Indicators and quotes work without a key.',
  errorAnalysis: 'Could not generate the analysis. Please try again.',
  errorGeneric: 'Something went wrong. Try again later.',
  disclaimerShort: 'Not financial advice.',
  updated: 'Updated',
};

export const translations: Record<Language, Dict> = { es, en };

export type Translation = Dict;
