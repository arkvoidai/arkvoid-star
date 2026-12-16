import type { ArtSlotId } from './manifest';

export type SceneTime = 'dawn' | 'day' | 'dusk' | 'night' | 'cosmos';

export type SceneMotif =
  | 'mist-valleys'
  | 'sect-courtyard'
  | 'hall-of-records'
  | 'sky-realms'
  | 'war-above-clouds'
  | 'spirit-beasts'
  | 'open-cosmos'
  | 'hero-valley';

export interface ScenePalette {
  id: string;
  skyTop: string;
  skyBottom: string;
  sunFill: string;
  sunRing: string;
  /** Atmospheric perspective stops: index 0 = farthest (lightest/bluest), last = nearest (deepest) */
  ridgeColors: string[];
  mistColor: string;
  cloudFill: string;
  cloudStroke: string;
  architectureFill: string;
  architectureAccent: string;
  lanternCore: string;
  lanternGlow: string;
  isDark?: boolean;
}

export interface SceneConfig {
  seed: string;
  palette: keyof typeof SCENE_PALETTES;
  mist: number;
  sun: 'sun' | 'moon' | 'seal' | 'none';
  clouds: number;
  time: SceneTime;
  ridges: number;
  motif: SceneMotif;
}

export interface PersonPortraitSpec {
  id: 'person-seren' | 'person-ione' | 'person-veyra' | 'person-mirel' | 'founder';
  name: string;
  accentPrimary: string;
  accentSecondary: string;
  inkWashLight: string;
  inkWashMid: string;
  inkWashCore: string;
  posture: 'warden' | 'alchemist' | 'keeper' | 'archivist' | 'founder';
  sealGlyph: 'gate' | 'crucible' | 'beast' | 'scroll' | 'ark';
}

/** Light-theme-friendly palettes per place (strictly porcelain, sky, ultramarine, violet, ink, cinnabar-peach) */
export const SCENE_PALETTES: Record<string, ScenePalette> = {
  'mist-valleys': {
    id: 'mist-valleys',
    skyTop: '#F4F5F8',
    skyBottom: '#DDE8FC',
    sunFill: '#E5482F',
    sunRing: 'rgba(42, 59, 255, 0.22)',
    ridgeColors: ['#CBDDFC', '#AEC8FB', '#89AEF7', '#5E7DF0', '#3144B8', '#151D44'],
    mistColor: '#FFFFFF',
    cloudFill: 'rgba(255, 255, 255, 0.86)',
    cloudStroke: 'rgba(42, 59, 255, 0.16)',
    architectureFill: '#121836',
    architectureAccent: '#E5482F',
    lanternCore: '#E5482F',
    lanternGlow: '#FF9A7D',
  },
  'sect-courtyard': {
    id: 'sect-courtyard',
    skyTop: '#F3F5FA',
    skyBottom: '#D6E2FA',
    sunFill: '#E5482F',
    sunRing: 'rgba(122, 92, 255, 0.22)',
    ridgeColors: ['#C5D8FB', '#9BBBF8', '#6B8CF2', '#3A4CD4', '#1B2457'],
    mistColor: '#F4F5F8',
    cloudFill: 'rgba(255, 255, 255, 0.88)',
    cloudStroke: 'rgba(42, 59, 255, 0.18)',
    architectureFill: '#0E1329',
    architectureAccent: '#2A3BFF',
    lanternCore: '#E5482F',
    lanternGlow: '#FF8D70',
  },
  'hall-of-records': {
    id: 'hall-of-records',
    skyTop: '#161D3D',
    skyBottom: '#0B0F1E',
    sunFill: '#9CC4FF',
    sunRing: 'rgba(156, 196, 255, 0.25)',
    ridgeColors: ['#212B59', '#192147', '#131937', '#0E132B', '#090C1C'],
    mistColor: '#9CC4FF',
    cloudFill: 'rgba(156, 196, 255, 0.12)',
    cloudStroke: 'rgba(156, 196, 255, 0.22)',
    architectureFill: '#070A16',
    architectureAccent: '#9CC4FF',
    lanternCore: '#E5482F',
    lanternGlow: '#FF9478',
    isDark: true,
  },
  'sky-realms': {
    id: 'sky-realms',
    skyTop: '#EFF4FD',
    skyBottom: '#CFE0FD',
    sunFill: '#FFFFFF',
    sunRing: 'rgba(42, 59, 255, 0.28)',
    ridgeColors: ['#DCE8FD', '#C4D9FC', '#A3C2FB', '#789BF5', '#4B67DC'],
    mistColor: '#FFFFFF',
    cloudFill: 'rgba(255, 255, 255, 0.92)',
    cloudStroke: 'rgba(122, 92, 255, 0.18)',
    architectureFill: '#1B2559',
    architectureAccent: '#7A5CFF',
    lanternCore: '#E5482F',
    lanternGlow: '#FFA288',
  },
  'war-above-clouds': {
    id: 'war-above-clouds',
    skyTop: '#EBEEF9',
    skyBottom: '#BAC6F7',
    sunFill: '#2A3BFF',
    sunRing: 'rgba(229, 72, 47, 0.42)',
    ridgeColors: ['#C5CFF8', '#98A8F0', '#6476DF', '#323F9C', '#12183E'],
    mistColor: '#F4F5F8',
    cloudFill: 'rgba(244, 245, 248, 0.85)',
    cloudStroke: 'rgba(42, 59, 255, 0.26)',
    architectureFill: '#0A0D18',
    architectureAccent: '#E5482F',
    lanternCore: '#E5482F',
    lanternGlow: '#FF8A6B',
  },
  'spirit-beasts': {
    id: 'spirit-beasts',
    skyTop: '#F3F6FB',
    skyBottom: '#DAE6FA',
    sunFill: '#9CC4FF',
    sunRing: 'rgba(122, 92, 255, 0.25)',
    ridgeColors: ['#CFE0FC', '#ACCAF9', '#7EA4F3', '#4B66D4', '#233075', '#0F1536'],
    mistColor: '#FFFFFF',
    cloudFill: 'rgba(255, 255, 255, 0.84)',
    cloudStroke: 'rgba(122, 92, 255, 0.2)',
    architectureFill: '#101633',
    architectureAccent: '#7A5CFF',
    lanternCore: '#E5482F',
    lanternGlow: '#FF987A',
  },
  'open-cosmos': {
    id: 'open-cosmos',
    skyTop: '#0B0F1E',
    skyBottom: '#161D42',
    sunFill: '#9CC4FF',
    sunRing: 'rgba(122, 92, 255, 0.38)',
    ridgeColors: ['#293475', '#1E275B', '#151B42', '#0E132F', '#090C1C'],
    mistColor: '#9CC4FF',
    cloudFill: 'rgba(156, 196, 255, 0.18)',
    cloudStroke: 'rgba(122, 92, 255, 0.3)',
    architectureFill: '#070A16',
    architectureAccent: '#9CC4FF',
    lanternCore: '#E5482F',
    lanternGlow: '#FF8D70',
    isDark: true,
  },
};

export const SCENE_REGISTRY: Partial<Record<ArtSlotId, SceneConfig>> = {
  'hero-valley': {
    seed: 'arkvoid-hero-valley-01',
    palette: 'mist-valleys',
    mist: 0.72,
    sun: 'seal',
    clouds: 0.65,
    time: 'dawn',
    ridges: 6,
    motif: 'hero-valley',
  },
  'place-mist-valleys': {
    seed: 'arkvoid-mist-valleys-01',
    palette: 'mist-valleys',
    mist: 0.9,
    sun: 'seal',
    clouds: 0.7,
    time: 'dawn',
    ridges: 6,
    motif: 'mist-valleys',
  },
  'place-sect-courtyard': {
    seed: 'arkvoid-sect-courtyard-02',
    palette: 'sect-courtyard',
    mist: 0.55,
    sun: 'sun',
    clouds: 0.5,
    time: 'day',
    ridges: 5,
    motif: 'sect-courtyard',
  },
  'place-hall-of-records': {
    seed: 'arkvoid-hall-of-records-03',
    palette: 'hall-of-records',
    mist: 0.35,
    sun: 'none',
    clouds: 0,
    time: 'night',
    ridges: 5,
    motif: 'hall-of-records',
  },
  'place-sky-realms': {
    seed: 'arkvoid-sky-realms-04',
    palette: 'sky-realms',
    mist: 0.75,
    sun: 'moon',
    clouds: 0.95,
    time: 'day',
    ridges: 5,
    motif: 'sky-realms',
  },
  'place-war-above-clouds': {
    seed: 'arkvoid-war-above-clouds-05',
    palette: 'war-above-clouds',
    mist: 0.68,
    sun: 'none',
    clouds: 0.85,
    time: 'dusk',
    ridges: 5,
    motif: 'war-above-clouds',
  },
  'place-spirit-beasts': {
    seed: 'arkvoid-spirit-beasts-06',
    palette: 'spirit-beasts',
    mist: 0.78,
    sun: 'moon',
    clouds: 0.55,
    time: 'dawn',
    ridges: 6,
    motif: 'spirit-beasts',
  },
  'place-open-cosmos': {
    seed: 'arkvoid-open-cosmos-07',
    palette: 'open-cosmos',
    mist: 0.2,
    sun: 'moon',
    clouds: 0.2,
    time: 'cosmos',
    ridges: 5,
    motif: 'open-cosmos',
  },
  'og-image': {
    seed: 'arkvoid-og-share-00',
    palette: 'mist-valleys',
    mist: 0.7,
    sun: 'seal',
    clouds: 0.6,
    time: 'dawn',
    ridges: 6,
    motif: 'mist-valleys',
  },
};

export const PERSON_PORTRAIT_SPECS: Record<
  PersonPortraitSpec['id'],
  PersonPortraitSpec
> = {
  'person-seren': {
    id: 'person-seren',
    name: 'Seren Vael',
    accentPrimary: '#2A3BFF',
    accentSecondary: '#9CC4FF',
    inkWashLight: 'rgba(10, 13, 24, 0.11)',
    inkWashMid: 'rgba(17, 23, 48, 0.44)',
    inkWashCore: '#0A0D18',
    posture: 'warden',
    sealGlyph: 'gate',
  },
  'person-ione': {
    id: 'person-ione',
    name: 'Ione Marrow',
    accentPrimary: '#E5482F',
    accentSecondary: '#7A5CFF',
    inkWashLight: 'rgba(10, 13, 24, 0.11)',
    inkWashMid: 'rgba(20, 18, 46, 0.42)',
    inkWashCore: '#0B0F1E',
    posture: 'alchemist',
    sealGlyph: 'crucible',
  },
  'person-veyra': {
    id: 'person-veyra',
    name: 'Veyra Ashgrove',
    accentPrimary: '#7A5CFF',
    accentSecondary: '#9CC4FF',
    inkWashLight: 'rgba(10, 13, 24, 0.11)',
    inkWashMid: 'rgba(15, 22, 52, 0.42)',
    inkWashCore: '#0A0D18',
    posture: 'keeper',
    sealGlyph: 'beast',
  },
  'person-mirel': {
    id: 'person-mirel',
    name: 'Mirel Dawnquill',
    accentPrimary: '#0B0F1E',
    accentSecondary: '#2A3BFF',
    inkWashLight: 'rgba(10, 13, 24, 0.12)',
    inkWashMid: 'rgba(11, 15, 30, 0.48)',
    inkWashCore: '#0A0D18',
    posture: 'archivist',
    sealGlyph: 'scroll',
  },
  founder: {
    id: 'founder',
    name: 'Manish Talukdar',
    accentPrimary: '#2A3BFF',
    accentSecondary: '#9CC4FF',
    inkWashLight: 'rgba(10, 13, 24, 0.10)',
    inkWashMid: 'rgba(11, 15, 30, 0.44)',
    inkWashCore: '#0A0D18',
    posture: 'founder',
    sealGlyph: 'ark',
  },
};

// ---------------- Deterministic PRNG & Noise ----------------

export function hashSeed(seed: string | number): number {
  const str = String(seed);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createRng(seed: string | number): () => number {
  let state = hashSeed(seed) || 1;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash1D(n: number, seedInt: number): number {
  let x = Math.imul(n ^ seedInt, 0x27d4eb2d);
  x = (x ^ (x >>> 15)) >>> 0;
  x = Math.imul(x, 0x85ebca6b) >>> 0;
  x = (x ^ (x >>> 13)) >>> 0;
  return x / 4294967295;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

export function valueNoise1D(x: number, seedInt: number): number {
  const i = Math.floor(x);
  const f = x - i;
  const a = hash1D(i, seedInt);
  const b = hash1D(i + 1, seedInt);
  return a + (b - a) * smoothstep(f);
}

export function fbm1D(
  x: number,
  seedInt: number,
  octaves = 4,
  lacunarity = 2.05,
  gain = 0.48,
): number {
  let amplitude = 1;
  let frequency = 1;
  let total = 0;
  let norm = 0;
  for (let o = 0; o < octaves; o++) {
    // Ridge folding creates crisp xianxia karst peaks
    const n = valueNoise1D(x * frequency, seedInt + o * 1013);
    const ridged = 1 - Math.abs(n * 2 - 1);
    total += ridged * amplitude;
    norm += amplitude;
    amplitude *= gain;
    frequency *= lacunarity;
  }
  return total / (norm || 1);
}

// ---------------- Cached SVG Path Geometry ----------------

export interface RidgeLayerGeometry {
  d: string;
  crestD: string;
  peakX: number;
  peakY: number;
  valleyX: number;
  valleyY: number;
  baseY: number;
}

export interface MistBandGeometry {
  id: string;
  y: number;
  height: number;
  d: string;
  opacity: number;
  durationSec: number;
  direction: 1 | -1;
}

export interface StarPoint {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
}

export interface CloudRibbonGeometry {
  d: string;
  x: number;
  y: number;
  opacity: number;
  durationSec: number;
  direction: 1 | -1;
}

export interface CachedSceneGeometry {
  ridges: RidgeLayerGeometry[];
  mistBands: MistBandGeometry[];
  stars: StarPoint[];
  clouds: CloudRibbonGeometry[];
}

const SCENE_CACHE = new Map<string, CachedSceneGeometry>();

const VIEW_W = 800;
const VIEW_H = 1000;

export function getSceneGeometry(params: {
  seed: string | number;
  ridgeCount: number;
  mistAmount: number;
  cloudAmount: number;
  includeStars: boolean;
}): CachedSceneGeometry {
  const count = Math.max(5, Math.min(7, Math.round(params.ridgeCount)));
  const cacheKey = `${params.seed}|r=${count}|m=${params.mistAmount.toFixed(2)}|c=${params.cloudAmount.toFixed(2)}|s=${params.includeStars ? 1 : 0}`;
  const cached = SCENE_CACHE.get(cacheKey);
  if (cached) return cached;

  const seedInt = hashSeed(params.seed);
  const rng = createRng(seedInt);

  const ridges: RidgeLayerGeometry[] = [];
  const startY = 390;
  const endY = 850;
  const steps = 44;

  for (let layer = 0; layer < count; layer++) {
    const t = count === 1 ? 0 : layer / (count - 1);
    const baseY = startY + t * (endY - startY);
    const amp = 175 - t * 65;
    const freq = 0.0042 + layer * 0.0009;
    const offset = rng() * 140;

    const pts: Array<{ x: number; y: number }> = [];
    let peakX = VIEW_W * 0.5;
    let peakY = baseY;
    let valleyX = VIEW_W * 0.5;
    let valleyY = 0;

    for (let i = 0; i <= steps; i++) {
      const x = -20 + (i / steps) * (VIEW_W + 40);
      const n = fbm1D(x * freq + offset, seedInt + layer * 317, 4);
      // Center-weighted silhouette dip or peak variety
      const envelope = 0.72 + 0.28 * Math.sin((i / steps) * Math.PI + layer * 0.8);
      const y = Number((baseY - n * amp * envelope).toFixed(1));
      pts.push({ x: Number(x.toFixed(1)), y });
      if (x > 140 && x < VIEW_W - 140 && y < peakY) {
        peakY = y;
        peakX = x;
      }
      if (x > 200 && x < VIEW_W - 200 && y > valleyY) {
        valleyY = y;
        valleyX = x;
      }
    }

    // Smooth quadratic path along ridge points
    let crestD = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const xc = ((pts[i].x + pts[i + 1].x) / 2).toFixed(1);
      const yc = ((pts[i].y + pts[i + 1].y) / 2).toFixed(1);
      crestD += ` Q ${pts[i].x} ${pts[i].y} ${xc} ${yc}`;
    }
    const last = pts[pts.length - 1];
    crestD += ` L ${last.x} ${last.y}`;

    const d = `${crestD} L ${VIEW_W + 20} ${VIEW_H + 20} L -20 ${VIEW_H + 20} Z`;
    ridges.push({ d, crestD, peakX, peakY, valleyX, valleyY, baseY });
  }

  // Drifting mist bands interleaved between ridgelines
  const mistBands: MistBandGeometry[] = [];
  const bandCount = params.mistAmount > 0 ? Math.max(2, Math.round(params.mistAmount * 4)) : 0;
  for (let b = 0; b < bandCount; b++) {
    const ratio = (b + 0.5) / bandCount;
    const y = 430 + ratio * 410;
    const w = 520 + rng() * 240;
    const h = 34 + rng() * 22;
    const x0 = -80 + rng() * 160;
    const d = `M ${x0} ${y + h * 0.5} C ${x0 + w * 0.25} ${y}, ${x0 + w * 0.65} ${y + h}, ${x0 + w} ${y + h * 0.45} C ${x0 + w * 0.72} ${y + h * 1.15}, ${x0 + w * 0.28} ${y + h * 0.85}, ${x0} ${y + h * 0.5} Z`;
    mistBands.push({
      id: `mist-${b}`,
      y,
      height: h,
      d,
      opacity: Number((0.26 + params.mistAmount * 0.34 - b * 0.04).toFixed(2)),
      durationSec: 16 + b * 4,
      direction: b % 2 === 0 ? 1 : -1,
    });
  }

  // Stylized xianxia cloud ribbons
  const clouds: CloudRibbonGeometry[] = [];
  const cloudCount = params.cloudAmount > 0 ? Math.max(2, Math.round(params.cloudAmount * 4)) : 0;
  for (let c = 0; c < cloudCount; c++) {
    const cx = 90 + rng() * 540;
    const cy = 140 + c * 74 + rng() * 34;
    const span = 150 + rng() * 110;
    const d = `M ${cx} ${cy} Q ${cx + span * 0.22} ${cy - 22} ${cx + span * 0.48} ${cy - 8} T ${cx + span} ${cy - 4} Q ${cx + span * 0.78} ${cy + 14} ${cx + span * 0.45} ${cy + 9} T ${cx} ${cy} Z`;
    clouds.push({
      d,
      x: cx,
      y: cy,
      opacity: Number((0.45 + rng() * 0.35).toFixed(2)),
      durationSec: 20 + c * 5,
      direction: c % 2 === 0 ? 1 : -1,
    });
  }

  // Deterministic star points for night/cosmos scenes
  const stars: StarPoint[] = [];
  if (params.includeStars) {
    const starCount = 72;
    for (let s = 0; s < starCount; s++) {
      stars.push({
        cx: Number((18 + rng() * (VIEW_W - 36)).toFixed(1)),
        cy: Number((18 + rng() * 680).toFixed(1)),
        r: Number((0.7 + rng() * 1.65).toFixed(2)),
        opacity: Number((0.25 + rng() * 0.7).toFixed(2)),
      });
    }
  }

  const computed: CachedSceneGeometry = { ridges, mistBands, stars, clouds };
  SCENE_CACHE.set(cacheKey, computed);
  return computed;
}

export { RidgeScene } from './RidgeScene';
export type { RidgeSceneProps } from './RidgeScene';
