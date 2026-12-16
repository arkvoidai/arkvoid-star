import React, { useId, useRef } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '../../lib/lenis';

export interface PillTabOption {
  id: string;
  label: string;
}

export interface PillTabsProps {
  options: PillTabOption[];
  value: string;
  onChange: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}

export const PillTabs: React.FC<PillTabsProps> = ({
  options,
  value,
  onChange,
  ariaLabel = 'Filter options',
  className = '',
}) => {
  const layoutGroupId = useId();
  const reducedMotion = useReducedMotion();
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIndex =
      e.key === 'ArrowRight'
        ? (index + 1) % options.length
        : (index - 1 + options.length) % options.length;
    onChange(options[nextIndex].id);
    buttonsRef.current[nextIndex]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1 p-1.5 rounded-full bg-[var(--paper)] border border-[var(--mist)] shadow-[0_2px_10px_-4px_rgba(10,13,24,0.06)] ${className}`.trim()}
    >
      {options.map((option, idx) => {
        const selected = option.id === value;
        return (
          <button
            key={option.id}
            ref={(el) => {
              buttonsRef.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(option.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`relative min-h-[44px] px-4 py-2 rounded-full text-[14px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] ${
              selected ? 'text-[var(--paper)]' : 'text-[var(--slate)] hover:text-[var(--ink)]'
            }`}
          >
            {selected ? (
              <motion.span
                layoutId={`pill-tab-active-${layoutGroupId}`}
                transition={
                  reducedMotion
                    ? { duration: 0.1 }
                    : { type: 'spring', stiffness: 380, damping: 32 }
                }
                className="absolute inset-0 rounded-full bg-[var(--ink)]"
                aria-hidden="true"
              />
            ) : null}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
};
