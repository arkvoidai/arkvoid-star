import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Chip, SectionHeader } from '../primitives';

export interface PageIntroProps {
  title: string;
  metaDescription: string;
  index: string;
  category: string;
  lead: string;
  italicWord?: string;
  continuation?: string;
  summary: string;
  statusLabel?: 'IN BUILD' | 'TARGET' | 'CONCEPT' | 'EXPLORING';
}

export const PageIntro: React.FC<PageIntroProps> = ({
  title,
  metaDescription,
  index,
  category,
  lead,
  italicWord,
  continuation,
  summary,
  statusLabel = 'IN BUILD',
}) => {
  return (
    <>
      <Helmet>
        <title>{title} — Arkvoid</title>
        <meta name="description" content={metaDescription} />
      </Helmet>

      <section className="ark-container pt-8 pb-12 md:pt-14 md:pb-16">
        <div className="mb-6">
          <Chip tone="cinnabar" sealMark>
            {statusLabel}
          </Chip>
        </div>
        <SectionHeader
          as="h1"
          index={index}
          category={category}
          lead={lead}
          italicWord={italicWord}
          continuation={continuation}
          description={summary}
        />
      </section>
    </>
  );
};
