# MarketPulse CL — Inteligencia de inversiones para Chile

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Gemini](https://img.shields.io/badge/IA-Gemini%202.5%20Flash-orange)

**MarketPulse CL** conecta la coyuntura económica y las noticias globales con su impacto
concreto sobre **tus fondos Fintual** y las **acciones del IPSA**. Usa IA generativa con
_Google Search Grounding_ para analizar el momento de mercado y generar **predicciones**
rankeadas de qué instrumentos tienen mayor probabilidad de subir o bajar. Enfocado 100% en Chile.

> ⚠️ **Aviso:** Esta herramienta es informativa y educativa. **No constituye asesoría
> financiera** ni recomendación de inversión. Toda inversión conlleva riesgo de pérdida.

---

## Qué hace

- **Pulso macro de Chile** — UF, dólar, euro, IPC, TPM, **cobre**, Imacec, desempleo y más,
  con mini-gráficos de tendencia. (mindicador.cl / Banco Central)
- **Mercado IPSA** — índice IPSA + mayores alzas y bajas de acciones de la Bolsa de Santiago.
- **Tu portafolio** — ingresa tus fondos Fintual y acciones manualmente (se guarda solo en tu
  navegador, sin credenciales). El análisis pondera el impacto sobre tu mezcla real.
- **Predicciones con IA** — ranking de acciones/fondos con dirección (alza/baja), confianza,
  horizonte y nivel de riesgo, con su fundamento.
- **Noticias e impacto** — eventos del mundo mapeados a los sectores y holdings que afectan.
- **Impacto en tu portafolio** — lectura agregada (favorable / neutral / adverso) y consideraciones.
- **Bilingüe** — español (Chile) por defecto, con interruptor a inglés.

---

## Arquitectura (segura por diseño)

```
Navegador (UI React/Next)  ──▶  Rutas API de Next.js (servidor)  ──▶  APIs externas
   nunca ve secretos              GEMINI_API_KEY, credenciales BCCh     Gemini · BCCh · Yahoo · mindicador
```

Toda llamada a servicios externos y **todas las claves** viven en el servidor. El navegador
solo habla con `/api/*`. Esto corrige la falla de la versión anterior, donde la API key de
Gemini se incrustaba en el bundle del cliente.

```
src/
  app/
    layout.tsx          Tipografía, metadatos
    page.tsx            Prefetch del macro (ISR) + render del dashboard
    api/
      indicators/       Macro (mindicador.cl)
      stocks/           IPSA + acciones (Yahoo Finance)
      analysis/         Motor de predicción (Gemini, grounded)
      status/           Flags de features según credenciales
  components/
    ui/                 Primitivas (Card, Badge, Sparkline, …)
    dashboard/          Header, MacroRibbon, MarketPanel, HoldingsPanel,
                        MacroOutlookCard, PredictionsPanel, EventsPanel, …
  lib/
    config/env.ts       Validación de entorno con Zod (server-only)
    clients/            mindicador · yahoo · bcentral · gemini
    ai/                 schema (Zod) + prompt engineering
    domain/             Universo IPSA + fondos Fintual
    utils/              http (timeout/UA), cn
  hooks/                useLocalStorage, useHoldings
  types/                Tipos de mercado, portafolio y API
```

---

## Integraciones de datos

| Fuente | Credencial | Uso |
| --- | --- | --- |
| **mindicador.cl** | No requiere | Indicadores macro (base siempre disponible) |
| **Yahoo Finance** (no oficial) | No requiere | IPSA (`^IPSA`) y acciones `.SN` |
| **Banco Central de Chile (BDE)** | Usuario + clave (gratis) | Series oficiales; complementa el macro |
| **Google Gemini** | API key | Análisis de noticias + predicciones |

**Degradación elegante:** sin ninguna clave, los indicadores y cotizaciones ya funcionan con
datos reales. La IA y el Banco Central se activan al agregar sus credenciales.

---

## Puesta en marcha

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar entorno
cp .env.example .env.local      # luego edita .env.local

# 3. Desarrollo
npm run dev                     # http://localhost:3000
```

### Variables de entorno (`.env.local`)

```env
# Google Gemini — análisis de IA + predicciones. https://aistudio.google.com/apikey
GEMINI_API_KEY=

# Banco Central de Chile (opcional). https://si3.bcentral.cl/Siete/es/Siete/API
BCENTRAL_API_USER=
BCENTRAL_API_PASS=
```

`.env.local` está en `.gitignore` y **nunca** debe commitearse.

---

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo (puerto 3000) |
| `npm run build` | Build de producción |
| `npm run start` | Sirve el build de producción |
| `npm run lint` | ESLint (next/core-web-vitals + TS) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier |

---

## Despliegue

Optimizado para **Vercel**: importa el repo y define `GEMINI_API_KEY` (y, opcionalmente, las
credenciales del Banco Central) en _Settings → Environment Variables_. El resto es automático.

---

## Limitaciones conocidas

- Los precios de Yahoo Finance provienen de un endpoint **no oficial** (sin SLA); algunos
  símbolos pueden fallar y se omiten con gracia.
- Fintual invierte en **fondos diversificados**, no en acciones individuales: las predicciones
  de acciones aplican al universo IPSA, mientras que los fondos se analizan por su perfil/sector.
- Las predicciones son estimaciones probabilísticas asistidas por IA, **no garantías**.

## Licencia

MIT.
