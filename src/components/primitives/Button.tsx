import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRightIcon } from '../../icons/ArkvoidIcons';
import { useReducedMotion } from '../../lib/lenis';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'night';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  magnetic?: boolean;
  cursorLabel?: 'Drag' | 'Open' | 'View';
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--ultramarine)] shadow-[0_8px_24px_-8px_rgba(10,13,24,0.28)]',
  secondary:
    'bg-[var(--paper)] text-[var(--ink)] border border-[var(--mist)] hover:border-[var(--ink)]/25 shadow-[0_2px_10px_-4px_rgba(10,13,24,0.08)]',
  ghost:
    'bg-transparent text-[var(--ink)] hover:bg-[var(--ink)]/5',
  night:
    'bg-[var(--ultramarine)] text-[var(--paper)] hover:bg-[var(--violet)] shadow-[0_12px_28px_-10px_rgba(42,59,255,0.45)]',
};

const CHIP_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-[var(--paper)]/16 text-[var(--paper)]',
  secondary: 'bg-[var(--porcelain)] text-[var(--ink)]',
  ghost: 'bg-[var(--ink)]/8 text-[var(--ink)]',
  night: 'bg-[var(--paper)]/18 text-[var(--paper)]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] px-4 py-2 text-[14px] gap-2.5',
  md: 'min-h-[46px] px-5 py-2.5 text-[15px] gap-3',
  lg: 'min-h-[54px] px-7 py-3 text-[16px] gap-3.5',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      arrow = true,
      magnetic = true,
      cursorLabel,
      className = '',
      children,
      disabled,
      onClick,
      type = 'button',
      ...rest
    },
    forwardedRef,
  ) => {
    const innerRef = useRef<HTMLButtonElement | null>(null);
    const reducedMotion = useReducedMotion();
    const [hovered, setHovered] = useState(false);

    const mx = useMotionValue(0);
    const my = useMotionValue(0);
    const sx = useSpring(mx, { stiffness: 320, damping: 24, mass: 0.4 });
    const sy = useSpring(my, { stiffness: 320, damping: 24, mass: 0.4 });

    const setRef = (node: HTMLButtonElement | null) => {
      innerRef.current = node;
      if (typeof forwardedRef === 'function') forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
      if (!magnetic || disabled || reducedMotion) return;
      if (e.pointerType !== 'mouse') return;
      const el = innerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      mx.set(dx * 6);
      my.set(dy * 4);
    };

    const handlePointerLeave = () => {
      setHovered(false);
      mx.set(0);
      my.set(0);
    };

    return (
      <motion.button
        ref={setRef}
        type={type}
        disabled={disabled}
        data-cursor={cursorLabel}
        style={magnetic && !reducedMotion ? { x: sx, y: sy } : undefined}
        whileTap={!disabled && !reducedMotion ? { scale: 0.97 } : undefined}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={onClick}
        className={`group relative inline-flex items-center justify-center rounded-full font-medium whitespace-nowrap shrink-0 select-none transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-[var(--ultramarine)] focus-visible:outline-offset-3 disabled:opacity-45 disabled:pointer-events-none cursor-pointer ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim()}
        {...(rest as Record<string, unknown>)}
      >
        <span>{children}</span>
        {arrow ? (
          <span
            aria-hidden="true"
            className={`relative inline-flex items-center justify-center w-7 h-7 rounded-full overflow-hidden transition-transform duration-200 ${CHIP_CLASSES[variant]}`}
            style={{
              transform: hovered && !reducedMotion ? 'translateX(2px)' : 'translateX(0px)',
            }}
          >
            <span
              className="inline-flex items-center justify-center transition-transform duration-200"
              style={{
                transform:
                  hovered && !reducedMotion
                    ? 'translate(2px, -2px)'
                    : 'translate(0px, 0px)',
              }}
            >
              <ArrowUpRightIcon size={15} />
            </span>
          </span>
        ) : null}
      </motion.button>
    );
  },
);

Button.displayName = 'Button';
