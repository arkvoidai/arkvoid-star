import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Card, Chip, SectionHeader } from '../../components/primitives';
import {
  ArrowUpRightIcon,
  LedgerSealIcon,
  PortalFrameIcon,
  RidgelineIcon,
} from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';
import { useViewNavigate } from '../../lib/navigation';

interface LayerCardSpec {
  index: string;
  title: string;
  tag: string;
  description: string;
  to: string;
  accentBg: string;
  icon: 'world' | 'engine' | 'platform';
}

const LAYERS: LayerCardSpec[] = [
  {
    index: '01',
    title: '01 The World',
    tag: 'In build',
    description:
      'A cultivation fantasy you play inside. Start as nobody in one sect and climb nine realms.',
    to: '/world',
    accentBg:
      'radial-gradient(85% 85% at 88% 18%, rgba(156, 196, 255, 0.36), transparent 65%), #FFFFFF',
    icon: 'world',
  },
  {
    index: '02',
    title: '02 The Engine',
    tag: 'Next',
    description:
      'The technology under the world: a permanent record, characters that read from it, and rules that cannot be talked around.',
    to: '/engine',
    accentBg:
      'radial-gradient(85% 85% at 88% 18%, rgba(42, 59, 255, 0.14), transparent 65%), #FFFFFF',
    icon: 'engine',
  },
  {
    index: '03',
    title: '03 The Platform',
    tag: 'Later',
    description:
      'The same world on a browser, a phone, then spatial devices when they add something real.',
    to: '/platform',
    accentBg:
      'radial-gradient(85% 85% at 88% 18%, rgba(122, 92, 255, 0.16), transparent 65%), #FFFFFF',
    icon: 'platform',
  },
];

const LayerMiniScene: React.FC<{ kind: LayerCardSpec['icon']; reduced: boolean }> = ({
  kind,
  reduced,
}) => {
  if (kind === 'world') {
    // 4-layer ridgeline with drifting mist bands and cinnabar sun-seal
    return (
      <svg viewBox="0 0 360 220" className="w-full h-full block" aria-hidden="true">
        <defs>
          <linearGradient id="wai-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F4F5F8" />
            <stop offset="100%" stopColor="#DCE6FB" />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill="url(#wai-sky)" />

        {/* Cinnabar sun-seal + subtle ring */}
        <circle cx="278" cy="58" r="21" fill="#E5482F" fillOpacity="0.88" />
        <circle cx="278" cy="58" r="38" fill="none" stroke="#2A3BFF" strokeOpacity="0.18" strokeWidth="1.2" />

        {/* 4-layer ridgeline */}
        <path
          d="M0 132 Q54 78 118 112 T248 88 T360 116 L360 220 L0 220 Z"
          fill="#9CC4FF"
          fillOpacity="0.48"
        />
        <path
          d="M0 152 Q86 106 168 142 T302 122 T360 144 L360 220 L0 220 Z"
          fill="#7A5CFF"
          fillOpacity="0.22"
        />
        {/* Drifting mist band 1 */}
        <motion.rect
          x="-40"
          y="138"
          width="190"
          height="14"
          rx="7"
          fill="#FFFFFF"
          fillOpacity="0.68"
          animate={reduced ? undefined : { x: [-20, 40, -20] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path
          d="M0 174 Q94 134 188 166 T360 150 L360 220 L0 220 Z"
          fill="#2A3BFF"
          fillOpacity="0.22"
        />
        {/* Drifting mist band 2 */}
        <motion.rect
          x="130"
          y="164"
          width="175"
          height="11"
          rx="5.5"
          fill="#FFFFFF"
          fillOpacity="0.58"
          animate={reduced ? undefined : { x: [140, 80, 140] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        />
        <path
          d="M0 194 Q112 166 218 188 T360 176 L360 220 L0 220 Z"
          fill="#0B0F1E"
          fillOpacity="0.42"
        />
      </svg>
    );
  }

  if (kind === 'engine') {
    // Animated ledger where lines write in one by one + gate blocking one line with cinnabar stamp
    return (
      <svg viewBox="0 0 360 220" className="w-full h-full block" aria-hidden="true">
        <rect width="360" height="220" fill="#F4F5F8" />
        <rect
          x="26"
          y="24"
          width="308"
          height="172"
          rx="20"
          fill="#FFFFFF"
          stroke="#E4E8F2"
          strokeWidth="1.5"
        />
        <line x1="66" y1="24" x2="66" y2="196" stroke="#E4E8F2" strokeWidth="1.5" />

        {/* Written ledger lines */}
        <motion.path
          d="M84 58 H222"
          stroke="#0A0D18"
          strokeWidth="3"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.1 }}
        />
        <motion.path
          d="M84 86 H204"
          stroke="#2A3BFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.28 }}
        />
        <motion.path
          d="M84 114 H216"
          stroke="#0A0D18"
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.46 }}
        />

        {/* Blocked line stopped by vertical rule gate + small cinnabar stamp */}
        <motion.path
          d="M84 150 H218"
          stroke="#8A93A6"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.6 }}
        />
        {/* Gate bar */}
        <rect x="228" y="130" width="8" height="42" rx="4" fill="#0A0D18" />
        {/* Blocked segment beyond gate */}
        <line
          x1="246"
          y1="150"
          x2="306"
          y2="150"
          stroke="#E4E8F2"
          strokeWidth="2.4"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />
        {/* Small cinnabar stamp */}
        <rect x="219" y="138" width="24" height="24" rx="7" fill="#E5482F" />
        <path
          d="M226 146 L236 154 M236 146 L226 154"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // The Platform: browser frame + phone frame showing the same scene, linked by a thin line to one record dot
  return (
    <svg viewBox="0 0 360 220" className="w-full h-full block" aria-hidden="true">
      <rect width="360" height="220" fill="#F4F5F8" />

      {/* Connecting thin line + single shared record dot */}
      <path
        d="M178 112 H242"
        stroke="#2A3BFF"
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />
      <circle cx="210" cy="112" r="6" fill="#E5482F" />
      <circle cx="210" cy="112" r="12" fill="none" stroke="#2A3BFF" strokeOpacity="0.28" strokeWidth="1.2" />

      {/* Mini Browser Frame */}
      <g>
        <rect
          x="22"
          y="36"
          width="160"
          height="118"
          rx="14"
          fill="#FFFFFF"
          stroke="#0A0D18"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
        <line x1="22" y1="54" x2="182" y2="54" stroke="#E4E8F2" strokeWidth="1.2" />
        <circle cx="34" cy="45" r="2.2" fill="#8A93A6" />
        <circle cx="42" cy="45" r="2.2" fill="#8A93A6" />
        <circle cx="50" cy="45" r="2.2" fill="#8A93A6" />
        {/* Same valley scene inside browser */}
        <circle cx="146" cy="78" r="9" fill="#E5482F" fillOpacity="0.82" />
        <path d="M24 134 Q68 96 112 122 T180 112 L180 152 L24 152 Z" fill="#9CC4FF" fillOpacity="0.55" />
        <path d="M24 144 Q86 118 134 138 T180 130 L180 152 L24 152 Z" fill="#2A3BFF" fillOpacity="0.25" />
      </g>

      {/* Mini Phone Frame */}
      <g>
        <rect
          x="240"
          y="28"
          width="94"
          height="164"
          rx="20"
          fill="#FFFFFF"
          stroke="#0A0D18"
          strokeOpacity="0.22"
          strokeWidth="1.8"
        />
        <rect x="271" y="36" width="32" height="6" rx="3" fill="#0A0D18" />
        {/* Same valley scene inside phone */}
        <circle cx="308" cy="72" r="8" fill="#E5482F" fillOpacity="0.82" />
        <path d="M242 146 Q272 110 302 134 T332 124 L332 184 L242 184 Z" fill="#9CC4FF" fillOpacity="0.55" />
        <path d="M242 162 Q284 136 312 156 T332 148 L332 184 L242 184 Z" fill="#2A3BFF" fillOpacity="0.25" />
      </g>
    </svg>
  );
};

const StickyLayerCard: React.FC<{
  layer: LayerCardSpec;
  isLast: boolean;
  onSelect: (to: string) => void;
}> = ({ layer, isLast, onSelect }) => {
  const slotRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: slotRef,
    offset: ['start 88px', 'end 88px'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.95]);

  const IconComponent =
    layer.icon === 'world'
      ? RidgelineIcon
      : layer.icon === 'engine'
        ? LedgerSealIcon
        : PortalFrameIcon;

  return (
    <div ref={slotRef} className="pb-6 lg:pb-10">
      <div className="sticky top-[88px]">
        <motion.div
          style={reducedMotion ? undefined : { scale, transformOrigin: '50% 0%' }}
        >
          <Card
            as="article"
            radius="panel"
            grain
            interactive
            cursorLabel="Open"
            role="link"
            tabIndex={0}
            aria-label={`${layer.title} — ${layer.tag}`}
            onClick={() => onSelect(layer.to)}
            onKeyDown={(e: React.KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(layer.to);
              }
            }}
            style={{ background: layer.accentBg }}
            className="p-6 sm:p-8 md:p-12 border border-[var(--mist)] shadow-[0_24px_60px_-20px_rgba(10,13,24,0.14)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col justify-between gap-5 md:gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--porcelain)] text-[var(--ink)] border border-[var(--mist)]">
                    <IconComponent size={20} />
                  </span>
                  <Chip
                    tone={layer.tag === 'In build' ? 'cinnabar' : 'neutral'}
                    sealMark={layer.tag === 'In build'}
                  >
                    {layer.tag}
                  </Chip>
                </div>

                <div>
                  <h3 className="type-h2 text-[var(--ink)]">{layer.title}</h3>
                  <p className="mt-3 md:mt-4 max-w-[46ch] text-[16px] md:text-[19px] leading-[1.5] text-[var(--slate)]">
                    {layer.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-2.5 text-[15px] font-medium text-[var(--ink)]">
                  <span>Explore {layer.title.replace(/^\d+\s+/, '')}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--ink)] text-[var(--paper)]"
                  >
                    <ArrowUpRightIcon size={15} />
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[24px] overflow-hidden border border-[var(--mist)] bg-[var(--porcelain)] aspect-[16/10]">
                  <LayerMiniScene kind={layer.icon} reduced={reducedMotion} />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export const WhatArkvoidIsSection: React.FC = () => {
  const navigate = useViewNavigate();

  return (
    <section aria-label="What Arkvoid is" className="ark-container py-14 md:py-24">
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index="03"
          category="What Arkvoid Is"
          lead="Three layers built"
          italicWord="as one"
          continuation="architecture."
        />
      </div>

      <div>
        {LAYERS.map((layer, idx) => (
          <StickyLayerCard
            key={layer.index}
            layer={layer}
            isLast={idx === LAYERS.length - 1}
            onSelect={(to) => navigate(to)}
          />
        ))}
      </div>

      {/* Explainer chip row */}
      <div className="mt-8 md:mt-12">
        <div className="inline-flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 rounded-[28px] sm:rounded-full bg-[var(--paper)] border border-[var(--mist)] px-5 py-3.5 shadow-[0_8px_24px_-12px_rgba(10,13,24,0.08)]">
          <span className="type-mono-label text-[var(--ultramarine)] shrink-0">
            What is cultivation?
          </span>
          <p className="text-[14px] md:text-[15px] leading-[1.45] text-[var(--slate)]">
            In Eastern fantasy, people train body and spirit to climb through realms of power, toward
            something close to immortality.
          </p>
        </div>
      </div>
    </section>
  );
};
