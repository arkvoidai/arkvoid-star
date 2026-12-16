import React from 'react';

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  title?: string;
}

const baseProps = (size: number): React.SVGProps<SVGSVGElement> => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
});

/** 1. Square chop seal mark with inner ridgeline fissure */
export const SealStampIcon: React.FC<IconProps> = ({ size = 20, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <path d="M7 15.5L10.5 10.5L13.2 13.5L17 8.5" />
    <path d="M7.5 8.5H10" />
  </svg>
);

/** 2. Diagonal directional arrow (used in magnetic CTA chips) */
export const ArrowUpRightIcon: React.FC<IconProps> = ({ size = 18, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <path d="M7 17L17 7" />
    <path d="M9.5 7H17V14.5" />
  </svg>
);

/** 3. Horizontal directional arrow */
export const ArrowRightIcon: React.FC<IconProps> = ({ size = 18, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <path d="M5 12H19" />
    <path d="M13.5 6.5L19 12L13.5 17.5" />
  </svg>
);

/** 4. Back-to-top arrow with ridgeline peak */
export const ArrowUpIcon: React.FC<IconProps> = ({ size = 18, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <path d="M12 19V5" />
    <path d="M6.5 10.5L12 5L17.5 10.5" />
  </svg>
);

/** 5. World / twin ridgeline horizon */
export const RidgelineIcon: React.FC<IconProps> = ({ size = 20, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <path d="M3 16.5L8.5 8.5L13 14L16.5 10L21 16.5" />
    <path d="M3 19.5H21" />
  </svg>
);

/** 6. Engine / permanent event ledger & seal orbit */
export const LedgerSealIcon: React.FC<IconProps> = ({ size = 20, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <rect x="4.5" y="4.5" width="15" height="15" rx="4" />
    <path d="M8.5 9.5H15.5" />
    <path d="M8.5 12.5H13.5" />
    <path d="M8.5 15.5H11.5" />
  </svg>
);

/** 7. Device / spatial viewport frame */
export const PortalFrameIcon: React.FC<IconProps> = ({ size = 20, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <rect x="3.5" y="5.5" width="17" height="13" rx="3.5" />
    <path d="M8 14.5L11 10.5L13.5 13L16 10" />
  </svg>
);

/** 8. Research / manuscript wave & rule arc */
export const ScrollWaveIcon: React.FC<IconProps> = ({ size = 20, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <path d="M4.5 15.5C7 10 10.5 10 12 12.5C13.5 15 17 15 19.5 8.5" />
    <circle cx="12" cy="12" r="8.5" />
  </svg>
);

/** 9. Roadmap / celestial waypoint node */
export const CompassNodeIcon: React.FC<IconProps> = ({ size = 20, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 6.5V9" />
    <path d="M12 15V17.5" />
    <path d="M9.5 14.5L14.5 9.5" />
  </svg>
);

/** 10. Plus/Minus state glyph for accordions */
export const PlusMinusIcon: React.FC<IconProps & { open?: boolean }> = ({
  size = 18,
  open = false,
  title,
  ...rest
}) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <path d="M5.5 12H18.5" />
    <path
      d="M12 5.5V18.5"
      style={{
        transformOrigin: '12px 12px',
        transform: open ? 'scaleY(0) rotate(90deg)' : 'scaleY(1) rotate(0deg)',
        opacity: open ? 0 : 1,
        transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease',
      }}
    />
  </svg>
);

/** 11. Pause / Play glyph for Marquee control */
export const PausePlayIcon: React.FC<IconProps & { paused?: boolean }> = ({
  size = 16,
  paused = false,
  title,
  ...rest
}) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    {paused ? (
      <path d="M8.5 6.5L17.5 12L8.5 17.5V6.5Z" />
    ) : (
      <>
        <path d="M9 6.5V17.5" />
        <path d="M15 6.5V17.5" />
      </>
    )}
  </svg>
);

/** 12. Check seal glyph for confirmation & verified rules */
export const CheckSealIcon: React.FC<IconProps> = ({ size = 18, title, ...rest }) => (
  <svg {...baseProps(size)} aria-hidden={title ? undefined : true} {...rest}>
    {title ? <title>{title}</title> : null}
    <rect x="4" y="4" width="16" height="16" rx="5" />
    <path d="M8.5 12.2L11 14.7L15.8 9.5" />
  </svg>
);

export const ARKVOID_ICONS = [
  { name: 'SealStampIcon', Component: SealStampIcon },
  { name: 'ArrowUpRightIcon', Component: ArrowUpRightIcon },
  { name: 'ArrowRightIcon', Component: ArrowRightIcon },
  { name: 'ArrowUpIcon', Component: ArrowUpIcon },
  { name: 'RidgelineIcon', Component: RidgelineIcon },
  { name: 'LedgerSealIcon', Component: LedgerSealIcon },
  { name: 'PortalFrameIcon', Component: PortalFrameIcon },
  { name: 'ScrollWaveIcon', Component: ScrollWaveIcon },
  { name: 'CompassNodeIcon', Component: CompassNodeIcon },
  { name: 'PlusMinusIcon', Component: PlusMinusIcon },
  { name: 'PausePlayIcon', Component: PausePlayIcon },
  { name: 'CheckSealIcon', Component: CheckSealIcon },
] as const;
