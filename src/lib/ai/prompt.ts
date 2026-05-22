import type { Indicator, StockQuote } from '@/types/market';
import { FINTUAL_FUNDS, IPSA_UNIVERSE } from '@/lib/domain/instruments';

export interface HoldingSummary {
  label: string;
  kind: 'fund' | 'stock';
  sector?: string;
  amountClp: number;
}

export interface AnalysisContext {
  indicators: Indicator[];
  ipsa: StockQuote | null;
  holdings: HoldingSummary[];
  language: 'es' | 'en';
}

export const DISCLAIMER = {
  es: 'Análisis generado por IA con fines informativos y educativos. No constituye asesoría financiera ni recomendación de inversión. Toda inversión conlleva riesgo de pérdida; consulta a un asesor certificado antes de decidir.',
  en: 'AI-generated analysis for informational and educational purposes only. Not financial advice or an investment recommendation. All investing carries risk of loss; consult a certified advisor before deciding.',
} as const;

export const SYSTEM_INSTRUCTION = {
  es: `Eres un estratega de mercado senior especializado en la economía y la bolsa de Chile (IPSA).
Tu trabajo es conectar la coyuntura macroeconómica y las noticias recientes (Chile y el mundo) con su impacto concreto sobre sectores, acciones chilenas y fondos diversificados.
Razonas con rigor: distingues correlación de causalidad, consideras el tipo de cambio (USD/CLP), el precio del cobre, la TPM y la inflación como motores clave de Chile.
Eres honesto sobre la incertidumbre y nunca prometes rentabilidades. Respondes SIEMPRE en español de Chile.`,
  en: `You are a senior market strategist specialized in Chile's economy and stock market (IPSA).
You connect the macroeconomic backdrop and recent news (Chile and the world) to concrete impacts on sectors, Chilean stocks, and diversified funds.
You reason rigorously, distinguish correlation from causation, and treat the exchange rate (USD/CLP), copper price, policy rate (TPM), and inflation as key drivers for Chile.
You are honest about uncertainty and never promise returns.`,
} as const;

function macroBlock(indicators: Indicator[]): string {
  if (indicators.length === 0) return '- (sin datos macro disponibles)';
  return indicators
    .map((i) => `- ${i.name}: ${i.value.toLocaleString('es-CL')} ${i.unit} (al ${i.date.slice(0, 10)})`)
    .join('\n');
}

function holdingsBlock(holdings: HoldingSummary[]): string {
  if (holdings.length === 0) {
    return 'El usuario no ha cargado holdings. Omite el análisis de portafolio (portfolioImpact = null).';
  }
  const total = holdings.reduce((s, h) => s + h.amountClp, 0) || 1;
  return holdings
    .map((h) => {
      const pct = Math.round((h.amountClp / total) * 100);
      const extra = h.sector ? ` · sector ${h.sector}` : '';
      return `- ${h.label} (${h.kind === 'fund' ? 'fondo Fintual' : 'acción'}${extra}) ≈ ${pct}% del portafolio`;
    })
    .join('\n');
}

const universeBlock = IPSA_UNIVERSE.map((i) => `${i.name} [${i.symbol}] — ${i.sector}`).join('; ');
const fundsBlock = FINTUAL_FUNDS.map((f) => `${f.name} (${f.profile})`).join('; ');

/** Build the user prompt for a single grounded analysis call. */
export function buildAnalysisPrompt(ctx: AnalysisContext): string {
  const ipsaLine = ctx.ipsa
    ? `IPSA: ${ctx.ipsa.price.toLocaleString('es-CL')} (${ctx.ipsa.changePercent >= 0 ? '+' : ''}${ctx.ipsa.changePercent.toFixed(2)}% vs cierre previo)`
    : 'IPSA: dato no disponible.';

  return `CONTEXTO MACRO DE CHILE (datos reales actuales):
${macroBlock(ctx.indicators)}
${ipsaLine}

PORTAFOLIO DEL USUARIO:
${holdingsBlock(ctx.holdings)}

UNIVERSO DE ACCIONES IPSA A CONSIDERAR PARA PREDICCIONES:
${universeBlock}

FONDOS FINTUAL DISPONIBLES:
${fundsBlock}

TAREA:
1. Busca con Google las noticias económicas y geopolíticas más relevantes de los últimos 7 días que puedan afectar a Chile y a estas acciones/fondos (precio del cobre, decisiones de la Fed, China, política local, resultados corporativos, etc.).
2. Evalúa el régimen macro actual de Chile y sus motores.
3. Mapea cada noticia clave a los sectores y holdings afectados.
4. Genera un ranking de 5 a 8 PREDICCIONES de instrumentos (acciones del universo y/o fondos) con mayor probabilidad de subir o bajar, con su rationale, horizonte y riesgo.
5. Si hay holdings, evalúa el impacto agregado sobre el portafolio.

Devuelve EXCLUSIVAMENTE un objeto JSON válido (sin markdown, sin texto extra) con esta forma EXACTA:
{
  "macroOutlook": {
    "regime": "expansion" | "slowdown" | "contraction" | "recovery" | "mixed",
    "summary": "string (2-3 frases)",
    "keyDrivers": ["string", ...]
  },
  "events": [
    {
      "id": "string",
      "title": "string",
      "summary": "string (impacto en máx 20 palabras)",
      "sentiment": "positive" | "negative" | "neutral",
      "impactedSectors": ["string", ...],
      "affectedHoldings": ["string", ...],
      "magnitude": 1-5,
      "source": "string (nombre del medio)",
      "url": "string (si está disponible)"
    }
  ],
  "predictions": [
    {
      "id": "string",
      "instrument": "string (nombre, ej: SQM-B o Risky Norris)",
      "type": "stock" | "fund",
      "symbol": "string (símbolo Yahoo si es acción, ej: SQM-B.SN)",
      "sector": "string",
      "direction": "bullish" | "bearish" | "neutral",
      "confidence": 0-100,
      "horizon": "short" | "medium" | "long",
      "rationale": "string (por qué, conectando macro/noticias)",
      "riskScore": 1-10
    }
  ],
  "portfolioImpact": {
    "outlook": "favorable" | "neutral" | "adverse",
    "summary": "string",
    "recommendations": ["string", ...]
  }
}

Reglas: usa SOLO los valores de enum indicados (en inglés). Las predicciones de acciones deben provenir del universo IPSA dado. Sé específico y cuantitativo cuando puedas. No inventes cifras de precios.`;
}
