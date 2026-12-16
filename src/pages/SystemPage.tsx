import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Art } from '../art/Art';
import { ART_SLOT_LIST } from '../art/manifest';
import {
  Accordion,
  Button,
  Card,
  Chip,
  Counter,
  IPhone16ProFrame,
  MacBookProFrame,
  Marquee,
  PillTabs,
  Reveal,
  SectionHeader,
  SnapCarousel,
  Squircle,
  TiltCard,
  useToast,
} from '../components/primitives';
import { ARKVOID_ICONS } from '../icons/ArkvoidIcons';
import { ARKVOID_COLORS } from '../styles/tokens';

export const SystemPage: React.FC = () => {
  const { pushToast } = useToast();
  const [tabValue, setTabValue] = useState('world');
  const [activeChip, setActiveChip] = useState<'all' | 'world' | 'engine'>('all');
  const [revealKey, setRevealKey] = useState(0);

  return (
    <>
      <Helmet>
        <title>Design System Verification — Arkvoid</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="ark-container py-10 md:py-16 space-y-20">
        {/* Intro */}
        <section>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Chip tone="cinnabar" sealMark>
              INTERNAL SYSTEM SPEC
            </Chip>
            <Chip tone="neutral">INK &amp; AURORA ON PORCELAIN</Chip>
          </div>
          <h1 className="type-display text-[var(--ink)]">
            Arkvoid <em className="type-serif-accent text-[var(--ultramarine)]">design</em>{' '}
            <span className="text-[var(--slate-soft)]">primitives.</span>
          </h1>
          <p className="mt-5 max-w-[64ch] text-[17px] text-[var(--slate)]">
            Every token, custom icon, interactive primitive, device frame, and Art manifest slot
            verified in all states.
          </p>
        </section>

        {/* 01 Color Tokens */}
        <section className="space-y-8">
          <SectionHeader
            index="01"
            category="Palette"
            lead="Ink and Aurora"
            continuation="on Porcelain."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {Object.entries(ARKVOID_COLORS).map(([name, hex]) => (
              <Card key={name} radius="sm" className="p-4 flex flex-col gap-3">
                <div
                  className="h-16 rounded-[12px] border border-black/8"
                  style={{ backgroundColor: hex }}
                />
                <div className="flex flex-col">
                  <span className="text-[14px] font-medium text-[var(--ink)]">{name}</span>
                  <span className="type-mono-label text-[11px] text-[var(--slate)]">{hex}</span>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 02 Typography & Reveal */}
        <section className="space-y-8">
          <SectionHeader
            index="02"
            category="Typography"
            lead="Bricolage, Inter Tight,"
            italicWord="Instrument"
            continuation="and JetBrains Mono."
          />
          <Card radius="panel" grain className="p-7 md:p-11 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="type-mono-label text-[var(--slate)]">
                MASKED RISE · 90MS STAGGER · CUBIC-BEZIER(0.22, 1, 0.36, 1)
              </span>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setRevealKey((k) => k + 1)}
              >
                Replay Reveal
              </Button>
            </div>
            <Reveal
              key={revealKey}
              lines={[
                'Line one rises from behind the mask.',
                'Line two follows ninety milliseconds later.',
                'Line three settles into porcelain calm.',
              ]}
              className="type-h3 text-[var(--ink)] space-y-1"
            >
              <span className="sr-only">Masked line reveal sample</span>
            </Reveal>
          </Card>
        </section>

        {/* 03 Custom 12-Icon SVG Set */}
        <section className="space-y-8">
          <SectionHeader
            index="03"
            category="Iconography"
            lead="Twelve custom SVG glyphs"
            continuation="at 1.5px stroke."
          />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {ARKVOID_ICONS.map(({ name, Component }) => (
              <Card key={name} radius="sm" className="p-5 flex flex-col items-start gap-4">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[var(--porcelain)] text-[var(--ink)]">
                  <Component size={20} />
                </span>
                <span className="type-mono-label text-[10px] text-[var(--slate)] break-all">
                  {name}
                </span>
              </Card>
            ))}
          </div>
        </section>

        {/* 04 Buttons, Chips, PillTabs, Toast */}
        <section className="space-y-8">
          <SectionHeader
            index="04"
            category="Controls"
            lead="Buttons, chips,"
            italicWord="tabs"
            continuation="and notifications."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <Card radius="card" className="lg:col-span-7 p-7 md:p-9 space-y-6">
              <span className="type-mono-label text-[var(--slate)]">
                MAGNETIC PILL BUTTONS · ALL STATES
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" cursorLabel="Open">
                  Primary Magnetic
                </Button>
                <Button variant="secondary" cursorLabel="View">
                  Secondary
                </Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="night">Night Accent</Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--mist)]">
                <Button size="sm" variant="secondary">
                  Small 44px+
                </Button>
                <Button size="md" variant="secondary">
                  Medium
                </Button>
                <Button size="lg" variant="primary" arrow={false}>
                  Large No Arrow
                </Button>
              </div>
            </Card>

            <Card radius="card" className="lg:col-span-5 p-7 md:p-9 space-y-6">
              <span className="type-mono-label text-[var(--slate)]">CHIPS &amp; TOASTS</span>
              <div className="flex flex-wrap gap-2">
                <Chip tone="neutral">NEUTRAL</Chip>
                <Chip tone="ultramarine">ULTRAMARINE</Chip>
                <Chip tone="cinnabar" sealMark>
                  SEAL ACCENT
                </Chip>
                <Chip tone="night">NIGHT</Chip>
              </div>
              <div className="flex flex-wrap gap-2">
                {(['all', 'world', 'engine'] as const).map((k) => (
                  <Chip key={k} active={activeChip === k} onClick={() => setActiveChip(k)}>
                    Filter: {k}
                  </Chip>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--mist)]">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    pushToast({
                      title: 'Rule check committed',
                      description: 'Event #4092 appended to permanent record.',
                      tone: 'ultramarine',
                    })
                  }
                >
                  Trigger Toast
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() =>
                    pushToast({
                      title: 'Cinnabar seal notice',
                      description: 'Example high-priority notice state.',
                      tone: 'cinnabar',
                    })
                  }
                >
                  Seal Toast
                </Button>
              </div>
            </Card>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <PillTabs
              value={tabValue}
              onChange={setTabValue}
              options={[
                { id: 'world', label: '01 World' },
                { id: 'engine', label: '02 Engine' },
                { id: 'platform', label: '03 Platform' },
              ]}
            />
            <span className="type-mono-label text-[var(--slate)]">
              ACTIVE TAB: {tabValue.toUpperCase()}
            </span>
          </div>
        </section>

        {/* 05 Squircle, TiltCard, Night Inset, Counter */}
        <section className="space-y-8">
          <SectionHeader
            index="05"
            category="Surfaces & Physics"
            lead="Squircles, tilt cards,"
            continuation="and view counters."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TiltCard>
              <Card radius="card" grain cursorLabel="View" className="p-8 h-full flex flex-col justify-between gap-8">
                <span className="type-mono-label text-[var(--slate)]">
                  SUPERELLIPSE(2.2) · 6DEG TILT
                </span>
                <div>
                  <div className="type-h2 text-[var(--ink)]">
                    <Counter value={14} suffix=" slots" />
                  </div>
                  <p className="mt-2 text-[15px] text-[var(--slate)]">
                    Registered art slots with procedural fallback rendering.
                  </p>
                </div>
              </Card>
            </TiltCard>

            <Card surface="night" radius="card" grain className="p-8 flex flex-col justify-between gap-8">
              <span className="type-mono-label text-[var(--sky)]">
                NIGHT INSET (MAX 15% PAGE)
              </span>
              <div>
                <div className="type-h2 text-[var(--paper)]">
                  <Counter value={3} />
                </div>
                <p className="mt-2 text-[15px] text-[var(--slate-soft)]">
                  Connected layers: World, Engine, and Cross-Device Platform.
                </p>
              </div>
            </Card>

            <Squircle
              radius="panel"
              className="p-8 bg-[var(--paper)] border border-[var(--mist)] flex flex-col justify-between gap-8"
            >
              <span className="type-mono-label text-[var(--slate)]">CURSOR TARGETS</span>
              <div className="flex flex-wrap gap-3">
                <span
                  data-cursor="Drag"
                  className="px-4 py-2 rounded-full bg-[var(--porcelain)] text-[14px] font-medium"
                >
                  Hover: Drag
                </span>
                <span
                  data-cursor="Open"
                  className="px-4 py-2 rounded-full bg-[var(--porcelain)] text-[14px] font-medium"
                >
                  Hover: Open
                </span>
                <span
                  data-cursor="View"
                  className="px-4 py-2 rounded-full bg-[var(--porcelain)] text-[14px] font-medium"
                >
                  Hover: View
                </span>
              </div>
            </Squircle>
          </div>
        </section>

        {/* 06 Marquee & SnapCarousel */}
        <section className="space-y-8">
          <SectionHeader
            index="06"
            category="Motion Tracks"
            lead="Pausable marquee"
            continuation="and inertia snap carousel."
          />

          <Marquee
            items={[
              <Chip key="1" tone="neutral">MIST VALLEYS</Chip>,
              <Chip key="2" tone="ultramarine">PERMANENT RECORD</Chip>,
              <Chip key="3" tone="neutral">HALL OF RECORDS</Chip>,
              <Chip key="4" tone="cinnabar" sealMark>RULE-CHECKED AI</Chip>,
              <Chip key="5" tone="neutral">SKY REALMS</Chip>,
              <Chip key="6" tone="night">OPEN COSMOS</Chip>,
            ]}
          />

          <SnapCarousel
            items={[
              <Card key="c1" radius="card" className="p-7 h-[240px] flex flex-col justify-between">
                <span className="type-mono-label text-[var(--slate)]">SLIDE 01 · TARGET</span>
                <h3 className="type-h3">Permanent World State</h3>
              </Card>,
              <Card key="c2" radius="card" className="p-7 h-[240px] flex flex-col justify-between">
                <span className="type-mono-label text-[var(--slate)]">SLIDE 02 · IN BUILD</span>
                <h3 className="type-h3">Rule-Checked Characters</h3>
              </Card>,
              <Card key="c3" radius="card" className="p-7 h-[240px] flex flex-col justify-between">
                <span className="type-mono-label text-[var(--slate)]">SLIDE 03 · IN BUILD</span>
                <h3 className="type-h3">Browser &amp; Phone Native</h3>
              </Card>,
              <Card key="c4" radius="card" className="p-7 h-[240px] flex flex-col justify-between">
                <span className="type-mono-label text-[var(--slate)]">SLIDE 04 · CONCEPT</span>
                <h3 className="type-h3">Spatial Horizons</h3>
              </Card>,
            ]}
          />
        </section>

        {/* 07 Accordion */}
        <section className="space-y-8 max-w-[920px]">
          <SectionHeader
            index="07"
            category="Disclosure"
            lead="Accordion with"
            continuation="plus-to-minus morph."
          />
          <Accordion
            defaultOpenId="sys-1"
            items={[
              {
                id: 'sys-1',
                meta: 'ACCESSIBILITY',
                question: 'Keyboard navigation & aria-expanded state',
                answer:
                  'Each trigger keeps a 56px+ height target, clear focus outline, and smooth height reveal.',
              },
              {
                id: 'sys-2',
                meta: 'MOTION',
                question: 'Reduced-motion compliance',
                answer:
                  'When prefers-reduced-motion is active, vertical collapses become clean opacity transitions.',
              },
            ]}
          />
        </section>

        {/* 08 Real Device Frames */}
        <section className="space-y-8">
          <SectionHeader
            index="08"
            category="Hardware Frames"
            lead="SVG + CSS devices"
            continuation="with live DOM screens."
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <MacBookProFrame title="arkvoid.com / Mist Valleys">
                <div className="p-5 h-full grid grid-cols-12 gap-4">
                  <div className="col-span-7 rounded-[12px] overflow-hidden">
                    <Art id="hero-valley" />
                  </div>
                  <div className="col-span-5 flex flex-col justify-between p-4 rounded-[12px] bg-[var(--paper)] border border-[var(--mist)]">
                    <span className="type-mono-label text-[var(--ultramarine)]">LIVE DOM</span>
                    <p className="text-[14px] text-[var(--ink)] font-medium">
                      Every screen inside a device frame is interactive DOM, never a flat box.
                    </p>
                  </div>
                </div>
              </MacBookProFrame>
            </div>
            <div className="lg:col-span-4">
              <IPhone16ProFrame title="Arkvoid">
                <div className="p-3 h-full flex flex-col gap-3">
                  <Art id="person-ione" className="rounded-[18px]" />
                  <div className="p-3 rounded-[16px] bg-[var(--paper)] border border-[var(--mist)]">
                    <span className="type-mono-label text-[10px] text-[var(--slate)]">
                      IONE · CONCORD
                    </span>
                    <p className="mt-1 text-[13px] text-[var(--ink)]">Oath logged · Turn 18</p>
                  </div>
                </div>
              </IPhone16ProFrame>
            </div>
          </div>
        </section>

        {/* 09 Art Slot Manifest */}
        <section className="space-y-8">
          <SectionHeader
            index="09"
            category="Art Slots"
            lead="Fourteen manifest slots"
            continuation="with procedural fallbacks."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ART_SLOT_LIST.map((slot) => (
              <Card key={slot.id} radius="card" className="p-4 flex flex-col gap-3">
                <div className="rounded-[22px] overflow-hidden">
                  <Art id={slot.id} />
                </div>
                <div className="px-1 flex items-center justify-between gap-2 text-[13px]">
                  <span className="font-medium text-[var(--ink)]">{slot.title}</span>
                  <span className="type-mono-label text-[10px] text-[var(--slate)] tabular-nums">
                    {slot.recommendedPx}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default SystemPage;
