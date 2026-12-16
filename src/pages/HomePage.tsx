import React, { Suspense, lazy } from 'react';
import { Helmet } from 'react-helmet-async';
import { HeroPreloader } from '../sections/hero/HeroPreloader';
import { HeroSection } from '../sections/hero/HeroSection';

const MemoryLoopSection = lazy(() =>
  import('../sections/hero/MemoryLoopSection').then((m) => ({ default: m.MemoryLoopSection })),
);
const WhatArkvoidIsSection = lazy(() =>
  import('../sections/hero/WhatArkvoidIsSection').then((m) => ({
    default: m.WhatArkvoidIsSection,
  })),
);
const PlacesSection = lazy(() =>
  import('../sections/world/PlacesSection').then((m) => ({ default: m.PlacesSection })),
);
const RealmsSection = lazy(() =>
  import('../sections/world/RealmsSection').then((m) => ({ default: m.RealmsSection })),
);
const PeopleSection = lazy(() =>
  import('../sections/world/PeopleSection').then((m) => ({ default: m.PeopleSection })),
);
const WatchADayPassSection = lazy(() =>
  import('../sections/loop/WatchADayPassSection').then((m) => ({
    default: m.WatchADayPassSection,
  })),
);
const LoopModulesBand = lazy(() =>
  import('../sections/loop/LoopModulesBand').then((m) => ({ default: m.LoopModulesBand })),
);
const EngineSection = lazy(() =>
  import('../sections/engine/EngineSection').then((m) => ({ default: m.EngineSection })),
);
const PlatformSection = lazy(() =>
  import('../sections/platform/PlatformSection').then((m) => ({ default: m.PlatformSection })),
);
const ResearchSection = lazy(() =>
  import('../sections/research/ResearchSection').then((m) => ({ default: m.ResearchSection })),
);
const RoadmapSection = lazy(() =>
  import('../sections/roadmap/RoadmapSection').then((m) => ({ default: m.RoadmapSection })),
);
const WhyNowSection = lazy(() =>
  import('../sections/why-now/WhyNowSection').then((m) => ({ default: m.WhyNowSection })),
);
const InvestSection = lazy(() =>
  import('../sections/invest/InvestSection').then((m) => ({ default: m.InvestSection })),
);
const FounderSection = lazy(() =>
  import('../sections/founder/FounderSection').then((m) => ({ default: m.FounderSection })),
);
const BuildWithUsSection = lazy(() =>
  import('../sections/join/BuildWithUsSection').then((m) => ({ default: m.BuildWithUsSection })),
);
const FaqSection = lazy(() =>
  import('../sections/faq/FaqSection').then((m) => ({ default: m.FaqSection })),
);
const WaitlistSection = lazy(() =>
  import('../sections/join/WaitlistSection').then((m) => ({ default: m.WaitlistSection })),
);

const SectionFallback: React.FC = () => (
  <div className="ark-container py-20" aria-hidden="true">
    <div className="h-[260px] rounded-[36px] bg-[var(--paper)]/60 border border-[var(--mist)]" />
  </div>
);

export const HomePage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Arkvoid — Enter a fantasy world that keeps living without you</title>
        <meta
          name="description"
          content="Arkvoid is a cultivation world you can walk into: sects, immortals and spirit beasts, played by AI characters who remember what you did and live their own days while you are offline."
        />
      </Helmet>

      <HeroPreloader />
      <HeroSection />

      <Suspense fallback={<SectionFallback />}>
        <MemoryLoopSection />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <WhatArkvoidIsSection />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <PlacesSection sectionIndex="04" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <RealmsSection sectionIndex="05" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <PeopleSection sectionIndex="06" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <WatchADayPassSection sectionIndex="07" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <LoopModulesBand />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <EngineSection sectionIndex="08" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <PlatformSection sectionIndex="09" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <ResearchSection sectionIndex="10" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <RoadmapSection sectionIndex="11" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <WhyNowSection sectionIndex="12" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <InvestSection sectionIndex="13" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <FounderSection sectionIndex="14" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <BuildWithUsSection sectionIndex="15" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <FaqSection sectionIndex="16" />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <WaitlistSection sectionIndex="17" />
      </Suspense>
    </>
  );
};

export default HomePage;
