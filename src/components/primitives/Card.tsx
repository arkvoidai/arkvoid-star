import React from 'react';
import { Squircle, type SquircleRadius } from './Squircle';

export type CardSurface = 'paper' | 'night' | 'porcelain';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  surface?: CardSurface;
  radius?: SquircleRadius;
  grain?: boolean;
  interactive?: boolean;
  cursorLabel?: 'Drag' | 'Open' | 'View';
  className?: string;
  children: React.ReactNode;
}

const SURFACE_CLASSES: Record<CardSurface, string> = {
  paper: 'ark-surface-paper',
  night: 'ark-surface-night',
  porcelain: 'bg-[var(--porcelain)] border border-[var(--mist)] text-[var(--ink)]',
};

export const Card = React.forwardRef<HTMLElement, CardProps>(
  (
    {
      as = 'div',
      surface = 'paper',
      radius = 'card',
      grain = false,
      interactive = false,
      cursorLabel,
      className = '',
      children,
      ...rest
    },
    ref,
  ) => {
    return (
      <Squircle
        ref={ref}
        as={as}
        radius={radius}
        data-cursor={cursorLabel}
        className={`relative overflow-hidden ${SURFACE_CLASSES[surface]} ${
          grain ? 'ark-grain' : ''
        } ${
          interactive
            ? 'transition-transform duration-300 ease-[var(--ease-settle)] hover:-translate-y-1 cursor-pointer'
            : ''
        } ${className}`.trim()}
        {...rest}
      >
        {children}
      </Squircle>
    );
  },
);

Card.displayName = 'Card';
