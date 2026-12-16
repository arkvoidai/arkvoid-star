import React from 'react';

export type SquircleRadius = 'card' | 'panel' | 'pill' | 'sm';

export interface SquircleProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  radius?: SquircleRadius;
  className?: string;
  children?: React.ReactNode;
}

const RADIUS_CLASS: Record<SquircleRadius, string> = {
  card: 'squircle-card',
  panel: 'squircle-panel',
  pill: 'squircle-pill',
  sm: 'squircle-sm',
};

export const Squircle = React.forwardRef<HTMLElement, SquircleProps>(
  ({ as: Component = 'div', radius = 'card', className = '', children, ...rest }, ref) => {
    const Tag = Component as React.ElementType;
    return (
      <Tag ref={ref} className={`${RADIUS_CLASS[radius]} ${className}`.trim()} {...rest}>
        {children}
      </Tag>
    );
  },
);

Squircle.displayName = 'Squircle';
