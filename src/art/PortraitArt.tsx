import React, { useId } from 'react';
import { PERSON_PORTRAIT_SPECS, type PersonPortraitSpec } from './scene';

export interface PortraitArtProps {
  id: PersonPortraitSpec['id'];
  className?: string;
}

const CalligraphicSeal: React.FC<{ glyph: PersonPortraitSpec['sealGlyph'] }> = ({ glyph }) => {
  return (
    <g transform="translate(492 678)">
      <rect x="0" y="0" width="54" height="54" rx="12" fill="#E5482F" />
      <rect
        x="4.5"
        y="4.5"
        width="45"
        height="45"
        rx="8.5"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.48"
        strokeWidth="1.2"
      />
      <g
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {glyph === 'gate' ? (
          <>
            <path d="M 16 39 V 17 H 38 V 39" />
            <path d="M 13 24 H 41" />
            <path d="M 27 17 V 39" />
          </>
        ) : null}
        {glyph === 'crucible' ? (
          <>
            <path d="M 17 17 H 37" />
            <path d="M 20 17 L 18 30 Q 27 41 36 30 L 34 17" />
            <path d="M 27 13 V 39" />
          </>
        ) : null}
        {glyph === 'beast' ? (
          <>
            <path d="M 16 36 C 18 22, 26 16, 38 17" />
            <path d="M 19 30 C 26 26, 33 28, 39 36" />
            <circle cx="23" cy="21" r="2.2" fill="#FFFFFF" stroke="none" />
          </>
        ) : null}
        {glyph === 'scroll' ? (
          <>
            <path d="M 16 18 H 38" />
            <path d="M 16 27 H 38" />
            <path d="M 16 36 H 31" />
            <path d="M 35 33 V 40" />
          </>
        ) : null}
        {glyph === 'ark' ? (
          <>
            <path d="M 15 36 L 27 15 L 39 36" />
            <path d="M 20 29 H 34" />
          </>
        ) : null}
      </g>
    </g>
  );
};

export const PortraitArt: React.FC<PortraitArtProps> = ({ id, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const spec = PERSON_PORTRAIT_SPECS[id];
  const auraId = `aura-${uid}`;
  const robeGradId = `robe-${uid}`;

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none bg-[#F4F5F8] ${className}`.trim()}
    >
      <svg
        viewBox="0 0 600 800"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={auraId} cx="50%" cy="38%" r="54%">
            <stop offset="0%" stopColor={spec.accentSecondary} stopOpacity="0.56" />
            <stop offset="48%" stopColor={spec.accentPrimary} stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F4F5F8" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={robeGradId} x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={spec.inkWashCore} stopOpacity="0.94" />
            <stop offset="58%" stopColor="#141B38" stopOpacity="0.86" />
            <stop offset="100%" stopColor={spec.accentPrimary} stopOpacity="0.45" />
          </linearGradient>
        </defs>

        {/* Porcelain ground */}
        <rect width="600" height="800" fill="#F4F5F8" />

        {/* Unique person aura wash */}
        <circle cx="300" cy="310" r="300" fill={`url(#${auraId})`} />

        {/* Editorial ink halo geometry */}
        <circle
          cx="300"
          cy="290"
          r="168"
          fill="none"
          stroke={spec.accentPrimary}
          strokeOpacity="0.24"
          strokeWidth="1.2"
        />
        <circle
          cx="300"
          cy="290"
          r="214"
          fill="none"
          stroke="#0A0D18"
          strokeOpacity="0.09"
          strokeWidth="1"
          strokeDasharray="5 9"
        />

        {/* Layer 1: Soft outer ink wash (draped silhouette) */}
        {spec.posture === 'warden' ? (
          <g>
            {/* Subtle vertical ward-spear / blade silhouette behind right shoulder */}
            <path
              d="M 412 108 L 424 148 L 352 760 L 342 760 Z"
              fill={spec.inkWashMid}
            />
            <path
              d="M 98 800 C 122 612, 165 485, 224 432 C 266 394, 342 396, 388 438 C 446 492, 488 618, 514 800 Z"
              fill={spec.inkWashLight}
            />
          </g>
        ) : null}

        {spec.posture === 'alchemist' ? (
          <g>
            {/* Rising elixir vapor ribbon from palm */}
            <path
              d="M 178 525 C 148 455, 198 398, 162 316 C 146 278, 170 232, 196 206 C 176 250, 174 282, 194 328 C 222 392, 178 448, 206 520 Z"
              fill={spec.accentPrimary}
              fillOpacity="0.2"
            />
            <path
              d="M 78 800 C 108 608, 168 468, 240 422 C 296 388, 368 408, 424 468 C 478 528, 512 642, 536 800 Z"
              fill={spec.inkWashLight}
            />
          </g>
        ) : null}

        {spec.posture === 'keeper' ? (
          <g>
            {/* Twin spirit-beast ribbon wisps */}
            <path
              d="M 118 654 C 110 510, 152 382, 232 326 C 176 408, 156 512, 164 662 Z"
              fill={spec.accentPrimary}
              fillOpacity="0.22"
            />
            <path
              d="M 476 620 C 488 486, 444 374, 376 332 C 424 402, 444 504, 434 646 Z"
              fill={spec.accentSecondary}
              fillOpacity="0.34"
            />
            <path
              d="M 90 800 C 114 602, 172 478, 238 424 C 294 382, 344 394, 396 440 C 454 494, 498 620, 524 800 Z"
              fill={spec.inkWashLight}
            />
          </g>
        ) : null}

        {spec.posture === 'archivist' || spec.posture === 'founder' ? (
          <g>
            <path
              d="M 96 800 C 122 606, 170 472, 238 422 C 288 386, 336 392, 386 432 C 446 480, 488 614, 514 800 Z"
              fill={spec.inkWashLight}
            />
          </g>
        ) : null}

        {/* Layer 2: Mid ink-wash mantle & cross-lapel collar */}
        <path
          d="M 142 800 C 160 632, 198 504, 250 444 C 280 412, 326 412, 362 446 C 414 498, 452 630, 472 800 Z"
          fill={spec.inkWashMid}
        />

        {/* Layer 3: Core sumi ink bust & high collar */}
        <path
          d="M 176 800 C 192 648, 224 522, 266 462 L 300 492 L 338 462 C 382 522, 412 648, 428 800 Z"
          fill={`url(#${robeGradId})`}
        />

        {/* Crisp calligraphic lapel fold lines */}
        <path
          d="M 244 452 L 336 604"
          stroke="#FFFFFF"
          strokeOpacity="0.46"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M 358 452 L 298 550"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Neck & poised head silhouette (three-quarter editorial poise) */}
        <path
          d="M 282 378 L 280 462 Q 300 476 322 462 L 320 378 Z"
          fill={spec.inkWashCore}
        />

        {/* Distinct hair crown & silhouette per person */}
        {spec.posture === 'warden' ? (
          <g fill={spec.inkWashCore}>
            {/* High warden topknot + horizontal jade/steel pin */}
            <ellipse cx="300" cy="290" rx="50" ry="62" />
            <path d="M 278 232 C 280 202, 320 202, 322 232 Z" />
            <line
              x1="252"
              y1="220"
              x2="352"
              y2="214"
              stroke={spec.accentPrimary}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {spec.posture === 'alchemist' ? (
          <g fill={spec.inkWashCore}>
            {/* Contemplative tilted silhouette + twin curved hairpins */}
            <g transform="rotate(-5 300 295)">
              <ellipse cx="300" cy="292" rx="48" ry="60" />
              <circle cx="332" cy="252" r="21" />
              <line
                x1="316"
                y1="264"
                x2="368"
                y2="226"
                stroke="#E5482F"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line
                x1="314"
                y1="274"
                x2="362"
                y2="244"
                stroke="#7A5CFF"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          </g>
        ) : null}

        {spec.posture === 'keeper' ? (
          <g fill={spec.inkWashCore}>
            {/* Wind-swept long hair cascade + crescent ornament */}
            <ellipse cx="298" cy="290" rx="48" ry="61" />
            <path d="M 326 244 C 378 272, 392 362, 358 456 C 344 388, 344 322, 318 286 Z" />
            <path
              d="M 284 224 Q 304 206 326 222"
              fill="none"
              stroke={spec.accentSecondary}
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>
        ) : null}

        {spec.posture === 'archivist' ? (
          <g fill={spec.inkWashCore}>
            {/* Scholarly high chignon + tall collar frame */}
            <ellipse cx="300" cy="292" rx="47" ry="60" />
            <path d="M 280 234 C 284 192, 318 192, 320 234 Z" />
            <path
              d="M 244 452 L 260 398 L 300 416 L 340 398 L 356 452 Z"
              fill="#11162E"
            />
            <circle cx="300" cy="212" r="5" fill={spec.accentSecondary} />
          </g>
        ) : null}

        {spec.posture === 'founder' ? (
          <g fill={spec.inkWashCore}>
            <ellipse cx="300" cy="292" rx="48" ry="60" />
            <path
              d="M 256 266 Q 300 226 344 266"
              fill="none"
              stroke={spec.accentSecondary}
              strokeOpacity="0.4"
              strokeWidth="2"
            />
          </g>
        ) : null}

        {/* Subtle rim light stroke on shoulder */}
        <path
          d="M 192 590 C 212 518, 240 468, 266 446"
          fill="none"
          stroke={spec.accentSecondary}
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Bespoke calligraphic cinnabar seal glyph */}
        <CalligraphicSeal glyph={spec.sealGlyph} />
      </svg>

      {/* Subtle porcelain paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(10,13,24,0.65) 0.65px, transparent 0.65px), radial-gradient(rgba(42,59,255,0.45) 0.55px, transparent 0.55px)',
          backgroundSize: '13px 13px, 18px 18px',
          backgroundPosition: '0 0, 6px 8px',
        }}
      />
    </div>
  );
};
