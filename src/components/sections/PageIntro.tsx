import React from 'react';
import { useLocation } from 'react-router-dom';
import { Chip, SectionHeader } from '../primitives';
import { ROUTE_META } from '../seo/routeMeta';
import { SeoHead } from '../seo/SeoHead';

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
  const location = useLocation();
  const normalizedPath =
    location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
  const matchedMeta = ROUTE_META[normalizedPath];

  return (
    <>
      <SeoHead
        path={matchedMeta ? matchedMeta.path : normalizedPath}
        title={matchedMeta ? matchedMeta.title : `${title} — Arkvoid`}
        description={matchedMeta ? matchedMeta.description : metaDescription}
        noindex={!matchedMeta}
      />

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
