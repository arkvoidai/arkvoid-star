import React from 'react';
import { Accordion, Card, SectionHeader } from '../../components/primitives';
import { ARKVOID_FAQ_ITEMS } from './faqData';

export interface FaqSectionProps {
  sectionIndex?: string;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ sectionIndex = '16' }) => {
  return (
    <section id="faq" aria-label="Frequently asked questions" className="ark-container py-14 md:py-24">
      <div className="mb-10 md:mb-14">
        <SectionHeader
          index={sectionIndex}
          category="FAQ"
          lead="Direct answers"
          italicWord="without"
          continuation="jargon."
          description="Plain answers about the world, the permanent-record engine, pricing, privacy, and how we work."
        />
      </div>

      <Card
        radius="panel"
        className="p-6 sm:p-9 md:p-11 border border-[var(--mist)] bg-[var(--paper)] max-w-[980px]"
      >
        <Accordion items={ARKVOID_FAQ_ITEMS} defaultOpenId="what-is-arkvoid" />
      </Card>
    </section>
  );
};
