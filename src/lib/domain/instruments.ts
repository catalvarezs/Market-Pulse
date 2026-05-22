/**
 * Curated Chilean instrument universe.
 *
 * - IPSA stocks: liquid Santiago-listed names with their Yahoo Finance symbols
 *   (`.SN` suffix) and sector tags (in Spanish, for the Chile-focused UI).
 * - Fintual funds: the diversified portfolios Fintual offers. Fintual does not
 *   let you pick individual stocks, so we model funds separately and let the AI
 *   reason about the sectors/macro forces driving each one.
 */

export interface InstrumentMeta {
  symbol: string;
  name: string;
  sector: string;
}

/** Yahoo symbol for the IPSA index itself. */
export const IPSA_INDEX_SYMBOL = '^IPSA';

/** Major IPSA constituents (liquid, well-known). */
export const IPSA_UNIVERSE: InstrumentMeta[] = [
  { symbol: 'SQM-B.SN', name: 'SQM-B', sector: 'Minería / Litio' },
  { symbol: 'COPEC.SN', name: 'Empresas Copec', sector: 'Energía / Forestal' },
  { symbol: 'FALABELLA.SN', name: 'Falabella', sector: 'Retail' },
  { symbol: 'CENCOSUD.SN', name: 'Cencosud', sector: 'Retail' },
  { symbol: 'CHILE.SN', name: 'Banco de Chile', sector: 'Banca' },
  { symbol: 'BSANTANDER.SN', name: 'Banco Santander Chile', sector: 'Banca' },
  { symbol: 'BCI.SN', name: 'BCI', sector: 'Banca' },
  { symbol: 'CMPC.SN', name: 'Empresas CMPC', sector: 'Forestal / Celulosa' },
  { symbol: 'ENELAM.SN', name: 'Enel Américas', sector: 'Utilities / Energía' },
  { symbol: 'ENELCHILE.SN', name: 'Enel Chile', sector: 'Utilities / Energía' },
  { symbol: 'COLBUN.SN', name: 'Colbún', sector: 'Energía' },
  { symbol: 'CCU.SN', name: 'CCU', sector: 'Consumo / Bebidas' },
  { symbol: 'ANDINA-B.SN', name: 'Embotelladora Andina-B', sector: 'Consumo / Bebidas' },
  { symbol: 'PARAUCO.SN', name: 'Parque Arauco', sector: 'Inmobiliario' },
  { symbol: 'MALLPLAZA.SN', name: 'Mallplaza', sector: 'Inmobiliario' },
  { symbol: 'AGUAS-A.SN', name: 'Aguas Andinas-A', sector: 'Utilities / Agua' },
  { symbol: 'LTM.SN', name: 'LATAM Airlines', sector: 'Transporte / Aerolíneas' },
  { symbol: 'CAP.SN', name: 'CAP', sector: 'Minería / Acero' },
];

export type FintualRiskProfile = 'agresivo' | 'moderado' | 'conservador' | 'muy conservador';

export interface FintualFund {
  id: string;
  name: string;
  profile: FintualRiskProfile;
  /** Indicative equity exposure (0-100) — drives macro-sensitivity reasoning. */
  equityExposure: number;
  description: string;
}

/** Fintual's standard diversified funds. */
export const FINTUAL_FUNDS: FintualFund[] = [
  {
    id: 'risky-norris',
    name: 'Risky Norris',
    profile: 'agresivo',
    equityExposure: 90,
    description: 'Máximo crecimiento, alta exposición a renta variable global.',
  },
  {
    id: 'moderate-pit',
    name: 'Moderate Pit',
    profile: 'moderado',
    equityExposure: 60,
    description: 'Equilibrio entre crecimiento y estabilidad.',
  },
  {
    id: 'conservative-clooney',
    name: 'Conservative Clooney',
    profile: 'conservador',
    equityExposure: 30,
    description: 'Prioriza estabilidad con algo de crecimiento.',
  },
  {
    id: 'very-conservative-streep',
    name: 'Very Conservative Streep',
    profile: 'muy conservador',
    equityExposure: 15,
    description: 'Foco en preservación de capital, baja volatilidad.',
  },
];

export const SECTORS = Array.from(new Set(IPSA_UNIVERSE.map((i) => i.sector))).sort();

export function findInstrument(symbol: string): InstrumentMeta | undefined {
  return IPSA_UNIVERSE.find((i) => i.symbol === symbol);
}
