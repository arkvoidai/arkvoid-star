import React from 'react';
import { Reveal } from './Reveal';

export interface SectionHeaderProps {
  index: string;
  category: string;
  lead: string;
  italicWord?: string;
  continuation?: string;
  description?: string;
  as?: 'h1' | 'h2';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  category,
  lead,
  italicWord,
  continuation,
  description,
  as = 'h2',
  className = '',
}) => {
  const HeadingTag = as;
  const headingSizeClass = as === 'h1' ? 'type-display' : 'type-h2';

  return (
    <header className={`max-w-[1040px] ${className}`.trim()}>
      <div className="mb-5 flex items-center gap-3 text-[var(--slate)]">
        <span className="inline-block w-2 h-2 rounded-[2px] bg-[var(--cinnabar)]" aria-hidden="true" />
        <span className="type-mono-label">
          {index} / {category}
        </span>
      </div>

      <Reveal>
        <HeadingTag className={`${headingSizeClass} text-[var(--ink)]`}>
          <span>{lead}</span>
          {italicWord ? (
            <>
              {' '}
              <em className="type-serif-accent text-[var(--ultramarine)] not-italic font-normal">
                {italicWord}
              </em>
            </>
          ) : null}
          {continuation ? (
            <>
              {' '}
              <span className="text-[var(--slate-soft)]">{continuation}</span>
            </>
          ) : null}
        </HeadingTag>
      </Reveal>

      {description ? (
        <p className="mt-6 max-w-[60ch] text-[16px] md:text-[17px] leading-[1.55] text-[var(--slate)]">
          {description}
        </p>
      ) : null}
    </header>
  );
};
