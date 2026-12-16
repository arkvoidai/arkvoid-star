import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollContextValue {
  scrollY: number;
  direction: 'up' | 'down';
  condensed: boolean;
  hidden: boolean;
  scrollTo: (target: number | string | HTMLElement, options?: { immediate?: boolean }) => void;
  lockScroll: () => void;
  unlockScroll: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  scrollY: 0,
  direction: 'up',
  condensed: false,
  hidden: false,
  scrollTo: () => {},
  lockScroll: () => {},
  unlockScroll: () => {},
});

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const reducedMotion = useReducedMotion();
  const [scrollState, setScrollState] = useState<{
    scrollY: number;
    direction: 'up' | 'down';
    condensed: boolean;
    hidden: boolean;
  }>({
    scrollY: 0,
    direction: 'up',
    condensed: false,
    hidden: false,
  });

  const lastYRef = useRef(0);
  const lastDirRef = useRef<'up' | 'down'>('up');

  useEffect(() => {
    if (reducedMotion) {
      const onNativeScroll = () => {
        const y = window.scrollY;
        const delta = y - lastYRef.current;
        const dir: 'up' | 'down' =
          delta > 2 ? 'down' : delta < -2 ? 'up' : lastDirRef.current;
        lastYRef.current = y;
        lastDirRef.current = dir;
        setScrollState({
          scrollY: y,
          direction: dir,
          condensed: y > 36,
          hidden: y > 180 && dir === 'down',
        });
        ScrollTrigger.update();
      };
      window.addEventListener('scroll', onNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', onNativeScroll);
    }

    let cancelled = false;
    let lenisCleanup: (() => void) | null = null;
    let timeoutId = 0;

    const rafId = requestAnimationFrame(() => {
      timeoutId = window.setTimeout(() => {
        if (cancelled) return;

        const lenis = new Lenis({
          duration: 1.08,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.2,
        });

        lenisRef.current = lenis;

        const handleLenisScroll = ({ scroll }: { scroll: number }) => {
          ScrollTrigger.update();
          const delta = scroll - lastYRef.current;
          let nextDir: 'up' | 'down' = lastDirRef.current;
          if (delta > 3) nextDir = 'down';
          else if (delta < -3) nextDir = 'up';
          lastYRef.current = scroll;
          lastDirRef.current = nextDir;

          setScrollState((prev) => {
            const condensed = scroll > 36;
            const hidden = scroll > 180 && nextDir === 'down';
            if (
              Math.abs(prev.scrollY - scroll) < 1 &&
              prev.direction === nextDir &&
              prev.condensed === condensed &&
              prev.hidden === hidden
            ) {
              return prev;
            }
            return {
              scrollY: scroll,
              direction: nextDir,
              condensed,
              hidden,
            };
          });
        };

        lenis.on('scroll', handleLenisScroll);

        const tick = (time: number) => {
          lenis.raf(time * 1000);
        };

        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        lenisCleanup = () => {
          gsap.ticker.remove(tick);
          lenis.off('scroll', handleLenisScroll);
          lenis.destroy();
          lenisRef.current = null;
        };
      }, 0);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
      lenisCleanup?.();
    };
  }, [reducedMotion]);

  const scrollTo = useCallback(
    (target: number | string | HTMLElement, options?: { immediate?: boolean }) => {
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, {
          immediate: options?.immediate ?? false,
        });
      } else if (typeof target === 'number') {
        window.scrollTo({
          top: target,
          behavior: options?.immediate || reducedMotion ? 'auto' : 'smooth',
        });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) {
          el.scrollIntoView({ behavior: options?.immediate || reducedMotion ? 'auto' : 'smooth' });
        }
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: options?.immediate || reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion],
  );

  const lockScroll = useCallback(() => {
    document.body.style.overflow = 'hidden';
    lenisRef.current?.stop();
  }, []);

  const unlockScroll = useCallback(() => {
    document.body.style.overflow = '';
    lenisRef.current?.start();
  }, []);

  return (
    <ScrollContext.Provider
      value={{
        ...scrollState,
        scrollTo,
        lockScroll,
        unlockScroll,
      }}
    >
      {children}
    </ScrollContext.Provider>
  );
};

export function useLenisScroll() {
  return useContext(ScrollContext);
}
