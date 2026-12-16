import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '../lib/lenis';
import {
  SCENE_PALETTES,
  getSceneGeometry,
  type SceneMotif,
  type ScenePalette,
  type SceneTime,
} from './scene';

export interface RidgeSceneProps {
  seed: string | number;
  palette?: keyof typeof SCENE_PALETTES | ScenePalette;
  mist?: number | boolean;
  sun?: boolean | 'sun' | 'moon' | 'seal' | 'none';
  clouds?: number | boolean;
  time?: SceneTime;
  ridges?: number;
  motif?: SceneMotif;
  /** Normalized -1..1 pointer/tilt offset for interactive depth parallax */
  parallax?: { x: number; y: number };
  className?: string;
}

const PavilionSilhouette: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fill: string;
  accent: string;
  lanternCore?: string;
  lanternGlow?: string;
  showLantern?: boolean;
  glowId?: string;
}> = ({
  x,
  y,
  scale = 1,
  fill,
  accent,
  lanternCore = '#E5482F',
  lanternGlow = '#FF9A7D',
  showLantern = false,
  glowId,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Upper tier upswept roof */}
    <path
      d="M -26 -24 Q 0 -30 26 -24 Q 18 -17 16 -14 L -16 -14 Q -18 -17 -26 -24 Z"
      fill={fill}
    />
    {/* Finial */}
    <path d="M 0 -34 L 2.2 -27 L -2.2 -27 Z" fill={accent} />
    {/* Lower tier upswept eaves */}
    <path
      d="M -44 -6 Q 0 -13 44 -6 Q 32 3 28 6 L -28 6 Q -32 3 -44 -6 Z"
      fill={fill}
    />
    {/* Columns & base plinth */}
    <rect x="-20" y="5" width="4" height="18" fill={fill} />
    <rect x="-6" y="5" width="3.5" height="18" fill={fill} />
    <rect x="3" y="5" width="3.5" height="18" fill={fill} />
    <rect x="16" y="5" width="4" height="18" fill={fill} />
    <rect x="-28" y="23" width="56" height="5" rx="2" fill={fill} />
    {showLantern && glowId ? (
      <g>
        <circle cx="0" cy="13" r="14" fill={`url(#${glowId})`} />
        <ellipse cx="0" cy="12" rx="3" ry="4" fill={lanternCore} />
        <circle cx="0" cy="12" r="1.4" fill={lanternGlow} />
      </g>
    ) : null}
  </g>
);

const StoneBridge: React.FC<{
  x: number;
  y: number;
  width: number;
  fill: string;
}> = ({ x, y, width, fill }) => {
  const half = width / 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M ${-half} 16 Q 0 -12 ${half} 16 L ${half} 26 Q ${half * 0.55} 2 0 2 Q ${-half * 0.55} 2 ${-half} 26 Z`}
        fill={fill}
      />
      {/* Slender stone parapet posts */}
      {[-0.75, -0.38, 0, 0.38, 0.75].map((t) => {
        const px = t * half;
        const py = 2 + Math.pow(t, 2) * 10 - 8;
        return <rect key={t} x={px - 1.5} y={py} width="3" height="8" rx="1" fill={fill} />;
      })}
    </g>
  );
};

export const RidgeScene: React.FC<RidgeSceneProps> = ({
  seed,
  palette = 'mist-valleys',
  mist = 0.7,
  sun = 'seal',
  clouds = 0.6,
  time = 'day',
  ridges = 6,
  motif = 'mist-valleys',
  parallax,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const resolvedPalette: ScenePalette =
    typeof palette === 'string'
      ? SCENE_PALETTES[palette] ?? SCENE_PALETTES['mist-valleys']
      : palette;

  const mistAmount = typeof mist === 'boolean' ? (mist ? 0.75 : 0) : Math.max(0, Math.min(1, mist));
  const cloudAmount =
    typeof clouds === 'boolean' ? (clouds ? 0.65 : 0) : Math.max(0, Math.min(1, clouds));
  const sunMode = sun === true ? 'seal' : sun === false ? 'none' : sun;
  const includeStars = time === 'night' || time === 'cosmos' || motif === 'open-cosmos';

  const geometry = useMemo(
    () =>
      getSceneGeometry({
        seed,
        ridgeCount: ridges,
        mistAmount,
        cloudAmount,
        includeStars,
      }),
    [seed, ridges, mistAmount, cloudAmount, includeStars],
  );

  const animateMotion = inView && !reducedMotion;
  const px = parallax?.x ?? 0;
  const py = parallax?.y ?? 0;

  const layerTransform = (depth: number): React.CSSProperties | undefined =>
    parallax
      ? {
          transform: `translate3d(${(px * depth * 18).toFixed(1)}px, ${(py * depth * 14).toFixed(1)}px, 0)`,
          transition: 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
        }
      : undefined;

  const skyGradId = `sky-${uid}`;
  const sunGlowId = `sunglow-${uid}`;
  const lanternGlowId = `langlow-${uid}`;
  const shockGlowId = `shockglow-${uid}`;
  const beastAuraId = `beastaura-${uid}`;
  const cosmosNebulaId = `cosmos-${uid}`;
  const hallBeamId = `hallbeam-${uid}`;

  const ridgeColors = resolvedPalette.ridgeColors;
  const getRidgeColor = (idx: number, total: number) => {
    if (total <= 1) return ridgeColors[ridgeColors.length - 1];
    const mapped = Math.round((idx / (total - 1)) * (ridgeColors.length - 1));
    return ridgeColors[mapped] ?? ridgeColors[ridgeColors.length - 1];
  };

  return (
    <div
      ref={rootRef}
      className={`relative w-full h-full overflow-hidden select-none ${className}`.trim()}
      style={{
        backgroundColor: resolvedPalette.skyTop,
      }}
    >
      <style>{`
        @keyframes arkMistDriftRight {
          0%, 100% { transform: translate3d(-24px, 0, 0); }
          50% { transform: translate3d(28px, 0, 0); }
        }
        @keyframes arkMistDriftLeft {
          0%, 100% { transform: translate3d(24px, 0, 0); }
          50% { transform: translate3d(-28px, 0, 0); }
        }
        @keyframes arkFloatIsland {
          0%, 100% { transform: translate3d(0, -4px, 0); }
          50% { transform: translate3d(0, 5px, 0); }
        }
        @keyframes arkOrbitSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <svg
        viewBox="0 0 800 1000"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={resolvedPalette.skyTop} />
            <stop offset="100%" stopColor={resolvedPalette.skyBottom} />
          </linearGradient>

          <radialGradient id={sunGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={resolvedPalette.lanternGlow} stopOpacity="0.52" />
            <stop offset="55%" stopColor={resolvedPalette.sunFill} stopOpacity="0.16" />
            <stop offset="100%" stopColor={resolvedPalette.sunFill} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={lanternGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={resolvedPalette.lanternGlow} stopOpacity="0.88" />
            <stop offset="42%" stopColor={resolvedPalette.lanternCore} stopOpacity="0.34" />
            <stop offset="100%" stopColor={resolvedPalette.lanternCore} stopOpacity="0" />
          </radialGradient>

          <radialGradient id={shockGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E5482F" stopOpacity="0.48" />
            <stop offset="32%" stopColor="#2A3BFF" stopOpacity="0.28" />
            <stop offset="70%" stopColor="#9CC4FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#2A3BFF" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={beastAuraId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7A5CFF" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#9CC4FF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#9CC4FF" stopOpacity="0" />
          </radialGradient>

          <radialGradient id={cosmosNebulaId} cx="50%" cy="38%" r="60%">
            <stop offset="0%" stopColor="#2A3BFF" stopOpacity="0.36" />
            <stop offset="48%" stopColor="#7A5CFF" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0B0F1E" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={hallBeamId} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#9CC4FF" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#2A3BFF" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#0B0F1E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Base sky gradient */}
        <rect width="800" height="1000" fill={`url(#${skyGradId})`} />

        {/* Star field (night / cosmos) */}
        {geometry.stars.length > 0 ? (
          <g style={layerTransform(0.18)}>
            {geometry.stars.map((s, idx) => (
              <circle
                key={idx}
                cx={s.cx}
                cy={s.cy}
                r={s.r}
                fill={idx % 7 === 0 ? '#9CC4FF' : '#F4F5F8'}
                opacity={s.opacity}
              />
            ))}
          </g>
        ) : null}

        {/* Optional Sun / Moon / Seal */}
        {sunMode !== 'none' && motif !== 'hall-of-records' && motif !== 'open-cosmos' ? (
          <g style={layerTransform(0.28)}>
            <circle cx="575" cy="215" r="140" fill={`url(#${sunGlowId})`} />
            <circle
              cx="575"
              cy="215"
              r={sunMode === 'moon' ? 46 : 54}
              fill={resolvedPalette.sunFill}
              fillOpacity={sunMode === 'moon' ? 0.92 : 0.88}
            />
            <circle
              cx="575"
              cy="215"
              r="84"
              fill="none"
              stroke={resolvedPalette.sunRing}
              strokeWidth="1.2"
            />
            {sunMode === 'seal' ? (
              <circle
                cx="575"
                cy="215"
                r="108"
                fill="none"
                stroke={resolvedPalette.sunRing}
                strokeWidth="0.9"
                strokeDasharray="4 7"
              />
            ) : null}
          </g>
        ) : null}

        {/* Stylized xianxia clouds */}
        {geometry.clouds.length > 0 && motif !== 'hall-of-records' ? (
          <g style={layerTransform(0.35)}>
            {geometry.clouds.map((c, idx) => (
              <g
                key={idx}
                style={{
                  animation: animateMotion
                    ? `${c.direction === 1 ? 'arkMistDriftRight' : 'arkMistDriftLeft'} ${c.durationSec}s ease-in-out infinite`
                    : undefined,
                }}
              >
                <path
                  d={c.d}
                  fill={resolvedPalette.cloudFill}
                  stroke={resolvedPalette.cloudStroke}
                  strokeWidth="1"
                  opacity={c.opacity}
                />
              </g>
            ))}
          </g>
        ) : null}

        {/* ---------------- MOTIF-SPECIFIC ARCHITECTURE ---------------- */}

        {/* HALL OF RECORDS: Architectural library interior */}
        {motif === 'hall-of-records' ? (
          <g>
            {/* Clerestory vault skylight beams */}
            <polygon points="310,0 490,0 610,980 190,980" fill={`url(#${hallBeamId})`} />
            <path
              d="M 210 0 Q 400 170 590 0"
              fill="none"
              stroke="#9CC4FF"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <path
              d="M 110 0 Q 400 280 690 0"
              fill="none"
              stroke="#2A3BFF"
              strokeOpacity="0.28"
              strokeWidth="1.2"
            />

            {/* Left towering archival shelving silhouettes */}
            <g style={layerTransform(0.6)}>
              <path d="M 0 110 L 235 210 L 235 860 L 0 960 Z" fill="#0D1229" />
              {[250, 325, 400, 475, 550, 625, 700, 775].map((sy, idx) => (
                <g key={sy}>
                  <line
                    x1="12"
                    y1={sy - 55}
                    x2="224"
                    y2={sy}
                    stroke="#9CC4FF"
                    strokeOpacity="0.18"
                    strokeWidth="2"
                  />
                  {/* Scroll/folio notches */}
                  {[28, 54, 80, 108, 136, 166, 192].map((sx, j) => (
                    <rect
                      key={j}
                      x={sx}
                      y={sy - 54 + sx * 0.24}
                      width="10"
                      height={idx % 2 === 0 ? 22 : 16}
                      rx="2"
                      fill="#1B2552"
                    />
                  ))}
                </g>
              ))}
              {/* Vertical bay posts */}
              <line x1="92" y1="150" x2="92" y2="915" stroke="#070A16" strokeWidth="8" />
              <line x1="176" y1="186" x2="176" y2="880" stroke="#070A16" strokeWidth="7" />
            </g>

            {/* Right towering archival shelving silhouettes */}
            <g style={layerTransform(0.6)}>
              <path d="M 800 110 L 565 210 L 565 860 L 800 960 Z" fill="#0D1229" />
              {[250, 325, 400, 475, 550, 625, 700, 775].map((sy, idx) => (
                <g key={sy}>
                  <line
                    x1="788"
                    y1={sy - 55}
                    x2="576"
                    y2={sy}
                    stroke="#9CC4FF"
                    strokeOpacity="0.18"
                    strokeWidth="2"
                  />
                  {[596, 624, 654, 684, 712, 740, 764].map((sx, j) => (
                    <rect
                      key={j}
                      x={sx}
                      y={sy - 54 + (800 - sx) * 0.24}
                      width="10"
                      height={idx % 2 === 0 ? 20 : 15}
                      rx="2"
                      fill="#1B2552"
                    />
                  ))}
                </g>
              ))}
              <line x1="708" y1="150" x2="708" y2="915" stroke="#070A16" strokeWidth="8" />
              <line x1="624" y1="186" x2="624" y2="880" stroke="#070A16" strokeWidth="7" />
            </g>

            {/* Rear archive archway & tiered scroll vault */}
            <g style={layerTransform(0.35)}>
              <path
                d="M 275 840 L 275 430 Q 400 285 525 430 L 525 840 Z"
                fill="#111734"
                stroke="#9CC4FF"
                strokeOpacity="0.2"
                strokeWidth="1.5"
              />
              <circle
                cx="400"
                cy="455"
                r="52"
                fill="none"
                stroke="#9CC4FF"
                strokeOpacity="0.25"
                strokeWidth="1.2"
              />
              <circle cx="400" cy="455" r="14" fill="#2A3BFF" fillOpacity="0.45" />
            </g>

            {/* Hanging lanterns (cinnabar-peach glow, never yellow) */}
            <g style={layerTransform(0.85)}>
              {[
                { x: 258, y: 270, len: 130, r: 62 },
                { x: 400, y: 220, len: 150, r: 78 },
                { x: 542, y: 270, len: 130, r: 62 },
              ].map((l, idx) => (
                <g key={idx}>
                  <line
                    x1={l.x}
                    y1={l.y - l.len}
                    x2={l.x}
                    y2={l.y}
                    stroke="#9CC4FF"
                    strokeOpacity="0.32"
                    strokeWidth="1.2"
                  />
                  <circle cx={l.x} cy={l.y + 18} r={l.r} fill={`url(#${lanternGlowId})`} />
                  <rect x={l.x - 10} y={l.y} width="20" height="4" rx="2" fill="#070A16" />
                  <ellipse cx={l.x} cy={l.y + 18} rx="12" ry="16" fill="#E5482F" />
                  <ellipse cx={l.x} cy={l.y + 18} rx="5.5" ry="9" fill="#FF9478" />
                  <rect x={l.x - 8} y={l.y + 33} width="16" height="3.5" rx="1.5" fill="#070A16" />
                  <line
                    x1={l.x}
                    y1={l.y + 36}
                    x2={l.x}
                    y2={l.y + 49}
                    stroke="#E5482F"
                    strokeWidth="1.5"
                  />
                </g>
              ))}
            </g>

            {/* Foreground reading dais & mist floor */}
            <g style={layerTransform(1.05)}>
              <path d="M 150 875 L 650 875 L 740 1000 L 60 1000 Z" fill="#070A16" />
              <rect x="315" y="795" width="170" height="10" rx="3" fill="#0A0D18" />
              <rect x="382" y="805" width="36" height="72" fill="#0A0D18" />
              <rect x="240" y="860" width="320" height="18" rx="4" fill="#0B0F1E" />
            </g>
          </g>
        ) : null}

        {/* OPEN COSMOS: Nebula, orbital rings, distant mortal-world sliver */}
        {motif === 'open-cosmos' ? (
          <g>
            <ellipse cx="400" cy="360" rx="360" ry="260" fill={`url(#${cosmosNebulaId})`} />

            {/* Tilted orbital rings */}
            <g style={layerTransform(0.45)}>
              <g transform="rotate(-18 400 370)">
                <ellipse
                  cx="400"
                  cy="370"
                  rx="300"
                  ry="98"
                  fill="none"
                  stroke="#9CC4FF"
                  strokeOpacity="0.34"
                  strokeWidth="1.2"
                />
                <ellipse
                  cx="400"
                  cy="370"
                  rx="230"
                  ry="74"
                  fill="none"
                  stroke="#7A5CFF"
                  strokeOpacity="0.36"
                  strokeWidth="1.1"
                  strokeDasharray="6 8"
                />
                <circle cx="672" cy="340" r="6" fill="#9CC4FF" />
                <circle cx="176" cy="392" r="4.5" fill="#E5482F" />
              </g>
              <g transform="rotate(24 400 370)">
                <ellipse
                  cx="400"
                  cy="370"
                  rx="265"
                  ry="82"
                  fill="none"
                  stroke="#2A3BFF"
                  strokeOpacity="0.45"
                  strokeWidth="1.3"
                />
                <circle cx="520" cy="442" r="5" fill="#7A5CFF" />
              </g>
              {/* Celestial seal core */}
              <circle cx="400" cy="370" r="34" fill="#2A3BFF" fillOpacity="0.22" />
              <circle
                cx="400"
                cy="370"
                r="14"
                fill="none"
                stroke="#9CC4FF"
                strokeOpacity="0.65"
                strokeWidth="1.3"
              />
              <circle cx="400" cy="370" r="4.5" fill="#E5482F" />
            </g>

            {/* Distant mortal-world sliver at the bottom horizon */}
            <g style={layerTransform(0.95)}>
              <path
                d="M -40 870 Q 400 725 840 870 L 840 1020 L -40 1020 Z"
                fill="#070A16"
              />
              {/* Atmospheric crescent rim */}
              <path
                d="M -20 868 Q 400 724 820 868"
                fill="none"
                stroke="#9CC4FF"
                strokeOpacity="0.78"
                strokeWidth="3.5"
              />
              <path
                d="M 40 854 Q 400 732 760 854"
                fill="none"
                stroke="#2A3BFF"
                strokeOpacity="0.48"
                strokeWidth="8"
              />
              {/* Tiny distant sliver silhouette */}
              <path
                d="M 180 835 Q 290 792 400 806 Q 515 790 620 835 Q 500 818 400 820 Q 295 818 180 835 Z"
                fill="#9CC4FF"
                fillOpacity="0.28"
              />
            </g>
          </g>
        ) : null}

        {/* STANDARD / LANDSCAPE MOTIFS: Layered noise-based ridgelines with mist bands */}
        {motif !== 'hall-of-records' && motif !== 'open-cosmos' ? (
          <g>
            {geometry.ridges.map((ridge, idx) => {
              const total = geometry.ridges.length;
              const depth = 0.25 + (idx / Math.max(1, total - 1)) * 0.9;
              const fillColor = getRidgeColor(idx, total);

              // Sky Realms pushes mountain ridges lower into a sea-of-clouds floor
              const yShift = motif === 'sky-realms' ? 160 : motif === 'spirit-beasts' ? -30 : 0;

              return (
                <React.Fragment key={idx}>
                  <g style={layerTransform(depth)}>
                    <g transform={`translate(0 ${yShift})`}>
                      <path d={ridge.d} fill={fillColor} />
                      <path
                        d={ridge.crestD}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity={0.22 - idx * 0.025}
                        strokeWidth="1.2"
                      />

                      {/* Place 01 Mist Valleys: high pavilion on ridge 3 + stone arch bridge on ridge 4 */}
                      {motif === 'mist-valleys' && idx === 3 ? (
                        <PavilionSilhouette
                          x={ridge.peakX}
                          y={ridge.peakY - 12}
                          scale={0.85}
                          fill={fillColor}
                          accent={resolvedPalette.architectureAccent}
                          showLantern
                          glowId={lanternGlowId}
                        />
                      ) : null}
                      {motif === 'mist-valleys' && idx === 4 ? (
                        <StoneBridge
                          x={ridge.valleyX}
                          y={ridge.valleyY - 8}
                          width={120}
                          fill={fillColor}
                        />
                      ) : null}

                      {/* Hero Valley: subtle distant pavilion on ridge 3 */}
                      {motif === 'hero-valley' && idx === 3 ? (
                        <PavilionSilhouette
                          x={ridge.peakX}
                          y={ridge.peakY - 10}
                          scale={0.78}
                          fill={fillColor}
                          accent={resolvedPalette.architectureAccent}
                        />
                      ) : null}
                    </g>
                  </g>

                  {/* Interleaved drifting mist bands (CSS transform-only loop) */}
                  {geometry.mistBands[idx] ? (
                    <g style={layerTransform(depth + 0.08)}>
                      <g
                        style={{
                          animation: animateMotion
                            ? `${
                                geometry.mistBands[idx].direction === 1
                                  ? 'arkMistDriftRight'
                                  : 'arkMistDriftLeft'
                              } ${geometry.mistBands[idx].durationSec}s ease-in-out infinite`
                            : undefined,
                        }}
                      >
                        <path
                          d={geometry.mistBands[idx].d}
                          fill={resolvedPalette.mistColor}
                          opacity={geometry.mistBands[idx].opacity}
                        />
                      </g>
                    </g>
                  ) : null}
                </React.Fragment>
              );
            })}
          </g>
        ) : null}

        {/* SECT COURTYARD: Foreground courtyard wall, moon-gate, pavilion & lanterns */}
        {motif === 'sect-courtyard' ? (
          <g style={layerTransform(1.05)}>
            {/* Courtyard terrace wall */}
            <path d="M 0 770 L 800 770 L 800 1000 L 0 1000 Z" fill="#17204A" />
            <path d="M 0 845 L 800 845 L 800 1000 L 0 1000 Z" fill="#0E1329" />
            {/* Moon gate archway */}
            <circle cx="400" cy="700" r="88" fill="#D6E2FA" fillOpacity="0.92" />
            <circle
              cx="400"
              cy="700"
              r="94"
              fill="none"
              stroke="#0E1329"
              strokeWidth="12"
            />
            {/* Courtyard bridge & water reflection basin */}
            <StoneBridge x={400} y={840} width={220} fill="#0E1329" />
            {/* Left & Right upswept-eave gatehouse pavilions */}
            <PavilionSilhouette
              x={175}
              y={742}
              scale={1.35}
              fill="#0E1329"
              accent="#E5482F"
              showLantern
              glowId={lanternGlowId}
            />
            <PavilionSilhouette
              x={625}
              y={742}
              scale={1.35}
              fill="#0E1329"
              accent="#E5482F"
              showLantern
              glowId={lanternGlowId}
            />
          </g>
        ) : null}

        {/* SKY REALMS: Floating terrace islands, upswept sky halls, mist falls, connecting bridge */}
        {motif === 'sky-realms' ? (
          <g>
            {/* Distant high floating island */}
            <g style={layerTransform(0.55)}>
              <g
                style={{
                  animation: animateMotion ? 'arkFloatIsland 9s ease-in-out infinite' : undefined,
                }}
              >
                <path
                  d="M 110 300 L 265 300 L 238 355 L 195 430 L 152 365 Z"
                  fill="#5A77E2"
                />
                <rect x="104" y="294" width="168" height="8" rx="4" fill="#FFFFFF" />
                <PavilionSilhouette
                  x={186}
                  y={272}
                  scale={0.85}
                  fill="#293991"
                  accent="#7A5CFF"
                />
              </g>
            </g>

            {/* Primary central floating terrace */}
            <g style={layerTransform(0.9)}>
              <g
                style={{
                  animation: animateMotion
                    ? 'arkFloatIsland 11s ease-in-out infinite 1.2s'
                    : undefined,
                }}
              >
                <path
                  d="M 275 455 L 555 455 L 512 548 L 435 675 L 365 580 L 305 520 Z"
                  fill="#2B3EA8"
                />
                <path
                  d="M 335 455 L 555 455 L 512 548 L 435 675 L 405 560 Z"
                  fill="#1B2559"
                  fillOpacity="0.65"
                />
                <rect x="268" y="447" width="294" height="10" rx="5" fill="#F4F5F8" />
                {/* Mist cascade falling off the floating cliff */}
                <path
                  d="M 328 457 Q 320 560 334 690"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.6"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <PavilionSilhouette
                  x={415}
                  y={422}
                  scale={1.2}
                  fill="#1B2559"
                  accent="#E5482F"
                  showLantern
                  glowId={lanternGlowId}
                />
              </g>
            </g>

            {/* Right lower floating terrace + connecting stone bridge */}
            <g style={layerTransform(1.1)}>
              <StoneBridge x={590} y={482} width={135} fill="#2A3BFF" />
              <path
                d="M 605 505 L 745 505 L 718 575 L 672 648 L 626 566 Z"
                fill="#1E2B78"
              />
              <rect x="598" y="498" width="154" height="8" rx="4" fill="#FFFFFF" />
              <PavilionSilhouette
                x={675}
                y={476}
                scale={0.78}
                fill="#1B2559"
                accent="#7A5CFF"
              />
            </g>
          </g>
        ) : null}

        {/* WAR ABOVE CLOUDS: Expanding shock-ring & two cultivator silhouettes mid-clash */}
        {motif === 'war-above-clouds' ? (
          <g style={layerTransform(0.95)}>
            {/* Shock-ring core & concentric wave arcs */}
            <circle cx="400" cy="365" r="210" fill={`url(#${shockGlowId})`} />
            <circle
              cx="400"
              cy="365"
              r="95"
              fill="none"
              stroke="#2A3BFF"
              strokeOpacity="0.65"
              strokeWidth="2.4"
            />
            <circle
              cx="400"
              cy="365"
              r="148"
              fill="none"
              stroke="#9CC4FF"
              strokeOpacity="0.72"
              strokeWidth="1.6"
              strokeDasharray="16 10"
            />
            <circle
              cx="400"
              cy="365"
              r="204"
              fill="none"
              stroke="#E5482F"
              strokeOpacity="0.48"
              strokeWidth="1.4"
              strokeDasharray="6 14"
            />
            {/* Clash impact flare */}
            <path
              d="M 400 322 L 408 357 L 444 365 L 408 373 L 400 408 L 392 373 L 356 365 L 392 357 Z"
              fill="#FFFFFF"
            />
            <circle cx="400" cy="365" r="8" fill="#E5482F" />

            {/* Left Cultivator silhouette mid-clash (lunging forward with flowing sash + sword qi) */}
            <g fill="#0A0D18">
              {/* Flowing robes & trailing sleeves */}
              <path d="M 160 445 C 195 398, 250 370, 295 362 C 304 378, 294 402, 272 418 C 232 442, 198 468, 152 486 Z" />
              <path d="M 225 405 C 185 438, 130 452, 86 446 C 124 426, 174 404, 212 386 Z" />
              {/* Head & topknot */}
              <circle cx="288" cy="342" r="13" />
              <circle cx="281" cy="328" r="5" />
              {/* Forward sword arm & blade */}
              <path
                d="M 294 368 L 392 364"
                stroke="#0A0D18"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 332 366 L 398 364"
                stroke="#2A3BFF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>

            {/* Right Cultivator silhouette mid-clash (aerial counter-strike from above-right) */}
            <g fill="#12183E">
              <path d="M 632 288 C 588 308, 536 334, 502 358 C 498 376, 514 394, 538 398 C 578 394, 622 368, 668 334 Z" />
              <path d="M 556 332 C 602 292, 652 266, 704 256 C 668 286, 618 318, 574 344 Z" />
              <circle cx="512" cy="340" r="13" />
              <circle cx="520" cy="326" r="5" />
              <path
                d="M 504 360 L 406 365"
                stroke="#12183E"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <path
                d="M 464 362 L 402 365"
                stroke="#E5482F"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>
          </g>
        ) : null}

        {/* SPIRIT BEASTS: Quiet mountain lake + flowing multi-tailed beast silhouette */}
        {motif === 'spirit-beasts' ? (
          <g>
            {/* Mirrored lake plane */}
            <g style={layerTransform(0.75)}>
              <rect x="0" y="710" width="800" height="290" fill="#D5E3FB" />
              <rect x="0" y="710" width="800" height="290" fill="#2A3BFF" fillOpacity="0.12" />
              {/* Calm water reflection ripples */}
              {[742, 774, 812, 854, 902, 948].map((ry, i) => (
                <line
                  key={ry}
                  x1={90 + i * 35}
                  y1={ry}
                  x2={690 - i * 28}
                  y2={ry}
                  stroke="#FFFFFF"
                  strokeOpacity={0.55 - i * 0.06}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ))}
            </g>

            {/* Spirit beast aura & silhouette by the shore */}
            <g style={layerTransform(1.0)}>
              <ellipse cx="470" cy="645" rx="220" ry="115" fill={`url(#${beastAuraId})`} />
              {/* Foreground shore spit */}
              <path
                d="M 0 700 Q 170 670 330 715 Q 440 742 545 735 L 545 765 L 0 765 Z"
                fill="#101633"
              />

              {/* Flowing multi-tailed spirit beast silhouette */}
              <g fill="#0A0D18">
                {/* 5 sweeping calligraphic tails fanning gracefully */}
                <path d="M 380 688 C 440 618, 540 532, 675 516 C 608 558, 512 612, 415 696 Z" />
                <path d="M 386 692 C 460 638, 578 594, 702 602 C 622 628, 518 656, 416 700 Z" />
                <path d="M 385 696 C 470 662, 578 656, 682 686 C 594 692, 496 688, 412 706 Z" />
                <path d="M 374 686 C 420 598, 492 496, 608 456 C 556 516, 474 592, 404 692 Z" />
                <path d="M 365 684 C 392 586, 434 478, 520 420 C 488 492, 438 576, 392 690 Z" />
                {/* Haunches, torso, arched neck, crested head */}
                <path d="M 272 722 C 282 678, 318 662, 372 670 C 402 674, 412 698, 398 722 L 368 722 L 362 698 L 320 704 L 306 722 Z" />
                <path d="M 278 692 C 258 658, 250 620, 266 594 C 278 576, 304 584, 304 598 C 292 608, 290 644, 308 678 Z" />
                {/* Crown horns / spirit crest */}
                <path
                  d="M 278 588 C 284 556, 306 534, 326 524 C 312 544, 298 566, 290 590 Z"
                  fill="#7A5CFF"
                />
              </g>

              {/* Stone shore lantern with cinnabar-peach glow */}
              <g transform="translate(122 652)">
                <circle cx="0" cy="-16" r="32" fill={`url(#${lanternGlowId})`} />
                <rect x="-5" y="-6" width="10" height="36" fill="#101633" />
                <path d="M -16 -14 L 16 -14 L 10 -24 L -10 -24 Z" fill="#101633" />
                <rect x="-5" y="-14" width="10" height="8" rx="2" fill="#E5482F" />
              </g>
            </g>
          </g>
        ) : null}

        {/* Subtle ink horizon grounding line */}
        <rect
          x="0"
          y="996"
          width="800"
          height="4"
          fill={resolvedPalette.isDark ? '#0B0F1E' : '#151D44'}
          fillOpacity="0.12"
        />
      </svg>

      {/* Static lightweight grain texture (zero filter/blur on animating layers) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(10,13,24,0.65) 0.65px, transparent 0.65px), radial-gradient(rgba(42,59,255,0.45) 0.55px, transparent 0.55px)',
          backgroundSize: '14px 14px, 19px 19px',
          backgroundPosition: '0 0, 7px 9px',
        }}
      />
    </div>
  );
};
