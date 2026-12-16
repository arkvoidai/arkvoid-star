import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PlusMinusIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
  meta?: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string | null;
  allowMultiple?: boolean;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpenId = null,
  allowMultiple = false,
  className = '',
}) => {
  const baseId = useId();
  const reducedMotion = useReducedMotion();
  const [openIds, setOpenIds] = useState<string[]>(() => (defaultOpenId ? [defaultOpenId] : []));

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const exists = prev.includes(id);
      if (exists) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className={`divide-y divide-[var(--mist)] border-y border-[var(--mist)] ${className}`.trim()}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const triggerId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id} className="py-2">
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(item.id)}
              className="group w-full min-h-[56px] py-4 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] rounded-2xl"
            >
              <div className="flex flex-col gap-1.5">
                {item.meta ? (
                  <span className="type-mono-label text-[var(--slate-soft)]">{item.meta}</span>
                ) : null}
                <span className="text-[19px] md:text-[22px] font-medium tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--ultramarine)] transition-colors">
                  {item.question}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]'
                    : 'border-[var(--mist)] bg-[var(--paper)] text-[var(--ink)] group-hover:border-[var(--ink)]/30'
                }`}
              >
                <PlusMinusIcon open={isOpen} size={18} />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  animate={reducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: reducedMotion ? 0.14 : 0.34, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pb-6 pr-12 max-w-[68ch] text-[16px] md:text-[17px] leading-[1.6] text-[var(--slate)]">
                    {item.answer}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
