import React from 'react';

export type ChipTone = 'neutral' | 'ultramarine' | 'cinnabar' | 'night';

export interface ChipProps {
  tone?: ChipTone;
  active?: boolean;
  onClick?: () => void;
  sealMark?: boolean;
  className?: string;
  children: React.ReactNode;
}

const TONE_MAP: Record<ChipTone, string> = {
  neutral: 'text-[var(--slate)] border-[var(--mist)] bg-[var(--paper)]',
  ultramarine: 'text-[var(--ultramarine)] border-[var(--ultramarine)]/22 bg-[var(--ultramarine)]/6',
  cinnabar: 'text-[var(--cinnabar)] border-[var(--cinnabar)]/25 bg-[var(--cinnabar)]/6',
  night: 'text-[var(--paper)] border-white/15 bg-[var(--night)]',
};

export const Chip: React.FC<ChipProps> = ({
  tone = 'neutral',
  active = false,
  onClick,
  sealMark = false,
  className = '',
  children,
}) => {
  const interactive = typeof onClick === 'function';

  const baseClass = `inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 type-mono-label whitespace-nowrap shrink-0 transition-colors duration-200 ${
    active
      ? 'bg-[var(--ink)] text-[var(--paper)] border-[var(--ink)]'
      : TONE_MAP[tone]
  } ${
    interactive
      ? 'min-h-[44px] px-4 cursor-pointer hover:border-[var(--ink)]/35 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)]'
      : ''
  } ${className}`.trim();

  const content = (
    <>
      {sealMark ? (
        <span
          aria-hidden="true"
          className="inline-block w-2 h-2 rounded-[2px] bg-[var(--cinnabar)] shrink-0"
        />
      ) : null}
      <span>{children}</span>
    </>
  );

  if (interactive) {
    return (
      <button type="button" onClick={onClick} aria-pressed={active} className={baseClass}>
        {content}
      </button>
    );
  }

  return <span className={baseClass}>{content}</span>;
};
