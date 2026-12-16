import { useCallback } from 'react';
import { useNavigate, type NavigateOptions } from 'react-router-dom';

export interface NavRouteItem {
  label: string;
  to: string;
  index: string;
}

export const PRIMARY_NAV_LINKS: NavRouteItem[] = [
  { label: 'World', to: '/world', index: '01' },
  { label: 'Engine', to: '/engine', index: '02' },
  { label: 'Platform', to: '/platform', index: '03' },
  { label: 'Research', to: '/research', index: '04' },
  { label: 'Roadmap', to: '/roadmap', index: '05' },
  { label: 'Invest', to: '/invest', index: '06' },
  { label: 'FAQ', to: '/faq', index: '07' },
];

export const FOOTER_COLUMNS = {
  explore: [
    { label: 'World', to: '/world' },
    { label: 'Engine', to: '/engine' },
    { label: 'Platform', to: '/platform' },
    { label: 'Research', to: '/research' },
  ],
  company: [
    { label: 'Roadmap', to: '/roadmap' },
    { label: 'Invest', to: '/invest' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Join waitlist', to: '/waitlist' },
  ],
  legal: [
    { label: 'Privacy', to: '/privacy' },
    { label: 'Terms', to: '/terms' },
    { label: 'Notices', to: '/notices' },
  ],
} as const;

type DocWithTransition = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export function useViewNavigate() {
  const navigate = useNavigate();

  return useCallback(
    (to: string, options?: NavigateOptions) => {
      const doc = document as DocWithTransition;
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      if (doc.startViewTransition && !prefersReduced) {
        doc.startViewTransition(() => {
          navigate(to, options);
        });
      } else {
        navigate(to, options);
      }
    },
    [navigate],
  );
}
