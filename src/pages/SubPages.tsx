import React from 'react';
import { Button } from '../components/primitives';
import { PageIntro } from '../components/sections/PageIntro';
import { PlacesSection, RealmsSection, PeopleSection } from '../sections/world';
import { WatchADayPassSection, LoopModulesBand } from '../sections/loop';
import { EngineSection } from '../sections/engine';
import { PlatformSection } from '../sections/platform';
import { ResearchSection } from '../sections/research';
import { RoadmapSection } from '../sections/roadmap';
import { WhyNowSection } from '../sections/why-now';
import { InvestSection } from '../sections/invest';
import { FounderSection } from '../sections/founder';
import { BuildWithUsSection, WaitlistSection } from '../sections/join';
import { FaqSection } from '../sections/faq';
import { useViewNavigate } from '../lib/navigation';
import { ARKVOID_BRAND } from '../styles/tokens';

export const WorldPage: React.FC = () => (
  <>
    <PageIntro
      title="World"
      metaDescription="The World layer of Arkvoid — a persistent AI cultivation realm currently in build."
      index="01"
      category="World"
      lead="A living cultivation world"
      italicWord="shaped"
      continuation="by permanent deeds."
      summary="Regions, sects, spirit beasts, and wanderers operate on one shared timeline. Actions stay recorded across Mist Valleys, Sky Realms, and the Open Cosmos."
      statusLabel="IN BUILD"
    />
    <PlacesSection sectionIndex="02" />
    <RealmsSection sectionIndex="03" />
    <PeopleSection sectionIndex="04" />
  </>
);

export const EnginePage: React.FC = () => (
  <>
    <PageIntro
      title="Engine"
      metaDescription="The Arkvoid Engine — permanent event record and rule-checked AI characters."
      index="02"
      category="Engine"
      lead="Memory without drift,"
      italicWord="checked"
      continuation="against world law."
      summary="Every spoken promise, artifact transfer, and realm breakthrough passes through a deterministic rule layer before entering the permanent event record."
      statusLabel="IN BUILD"
    />
    <EngineSection sectionIndex="02" />
    <WatchADayPassSection sectionIndex="03" />
    <LoopModulesBand />
  </>
);

export const PlatformPage: React.FC = () => (
  <>
    <PageIntro
      title="Platform"
      metaDescription="Arkvoid on browser and phone first, with headsets tested and glasses kept strictly a design concept."
      index="03"
      category="Platform"
      lead="Browser and phone first,"
      italicWord="hardware"
      continuation="only when it earns its place."
      summary="One persistent world reached from desktop browsers and mobile phones first. Existing headsets are exploratory; Arkvoid glasses remain a design concept only."
      statusLabel="CONCEPT"
    />
    <PlatformSection sectionIndex="02" />
  </>
);

export const ResearchPage: React.FC = () => (
  <>
    <PageIntro
      title="Research"
      metaDescription="Arkvoid research targets for memory fidelity, lower repeat-task cost, background simulation budgets, and cross-device truth."
      index="04"
      category="Research"
      lead="Measured against"
      italicWord="strong"
      continuation="baselines first."
      summary="These are targets, not claimed results. Every metric is tested against strong baselines before we publish outcomes."
      statusLabel="TARGET"
    />
    <ResearchSection sectionIndex="02" />
  </>
);

export const RoadmapPage: React.FC = () => (
  <>
    <PageIntro
      title="Roadmap"
      metaDescription="Arkvoid development sequence starting October 2026 — each step opens only when the last is proven."
      index="05"
      category="Roadmap"
      lead="Measured milestones,"
      italicWord="proven"
      continuation="before moving forward."
      summary="Windows count from October 2026 and represent plans, not promises. Everything not yet built is labeled IN BUILD, TARGET, or EXPLORING."
      statusLabel="TARGET"
    />
    <RoadmapSection sectionIndex="02" />
  </>
);

export const InvestPage: React.FC = () => (
  <>
    <PageIntro
      title="Invest"
      metaDescription="Arkvoid Inc. — proof first, round allocation, honest risks, founder note, and co-builders."
      index="06"
      category="Invest"
      lead="Arkvoid Inc. is building"
      italicWord="proof"
      continuation="before scale."
      summary={`Founded by ${ARKVOID_BRAND.founder}. Direct inquiries reach ${ARKVOID_BRAND.email}. Nothing on this site is an offer to sell, or a request to buy, any security.`}
      statusLabel="IN BUILD"
    />
    <WhyNowSection sectionIndex="02" />
    <InvestSection sectionIndex="03" />
    <FounderSection sectionIndex="04" />
    <BuildWithUsSection sectionIndex="05" />
  </>
);

export const FaqPage: React.FC = () => (
  <>
    <PageIntro
      title="FAQ"
      metaDescription="Frequently asked questions about Arkvoid, the world, the engine, pricing, and waitlist privacy."
      index="07"
      category="FAQ"
      lead="Direct answers"
      italicWord="without"
      continuation="jargon."
      summary="Questions about what Arkvoid is building, how AI characters stay bounded by rules, pricing, and how your email is handled."
      statusLabel="IN BUILD"
    />
    <FaqSection sectionIndex="02" />
  </>
);

export const WaitlistPage: React.FC = () => (
  <>
    <PageIntro
      title="Waitlist"
      metaDescription="Join the Arkvoid early access waitlist for browser and phone."
      index="08"
      category="Waitlist"
      lead="Request early"
      italicWord="access"
      continuation="when cohorts open."
      summary="Arkvoid is in build. Leave your email and role for early test invites and honest progress updates."
      statusLabel="IN BUILD"
    />
    <WaitlistSection sectionIndex="02" />
  </>
);

export const LegalPage: React.FC<{ kind: 'privacy' | 'terms' | 'notices' }> = ({ kind }) => {
  const copy = {
    privacy: {
      title: 'Privacy',
      index: '09',
      lead: 'Privacy',
      continuation: 'in plain words.',
      body: `Arkvoid Inc. respects your privacy. This pre-launch site skeleton does not run third-party ad trackers. If you email ${ARKVOID_BRAND.email}, your correspondence is used only to reply to your inquiry.`,
    },
    terms: {
      title: 'Terms',
      index: '10',
      lead: 'Terms',
      continuation: 'of site use.',
      body: 'Materials on arkvoid.com describe an early-stage product currently in build. Roadmap items, targets, and concept art are illustrative plans and do not constitute binding commitments or warranties.',
    },
    notices: {
      title: 'Notices',
      index: '11',
      lead: 'Notices',
      continuation: 'and disclosures.',
      body: `${ARKVOID_BRAND.disclaimer} Arkvoid Inc. · Founder: ${ARKVOID_BRAND.founder} · Contact: ${ARKVOID_BRAND.email}.`,
    },
  }[kind];

  return (
    <>
      <PageIntro
        title={copy.title}
        metaDescription={`${copy.title} for Arkvoid Inc.`}
        index={copy.index}
        category="Legal"
        lead={copy.lead}
        continuation={copy.continuation}
        summary={copy.body}
        statusLabel="IN BUILD"
      />
    </>
  );
};

export const NotFoundPage: React.FC = () => {
  const navigate = useViewNavigate();

  return (
    <>
      <PageIntro
        title="404"
        metaDescription="Page not found on Arkvoid."
        index="404"
        category="Missing Route"
        lead="This realm path"
        italicWord="does not"
        continuation="exist yet."
        summary="Return to the main page or explore one of the active layers from the navigation bar."
        statusLabel="IN BUILD"
      />
      <section className="ark-container pb-24">
        <Button variant="primary" onClick={() => navigate('/')}>
          Return home
        </Button>
      </section>
    </>
  );
};
