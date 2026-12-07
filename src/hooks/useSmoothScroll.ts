import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let globalLenis: Lenis | null = null;
type ScrollListener = (scroll: number) => void;
const scrollListeners: Set<ScrollListener> = new Set();

export const getLenis = (): Lenis | null => globalLenis;

export const subscribeToScroll = (fn: ScrollListener): (() => void) => {
  scrollListeners.add(fn);
  return () => {
    scrollListeners.delete(fn);
  };
};

export const scrollToTop = (options?: { duration?: number; instant?: boolean; onComplete?: () => void }) => {
  const prefersReducedMotion =
    options?.instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const currentScroll = globalLenis ? globalLenis.scroll : window.scrollY;
  if (currentScroll <= 1) {
    return;
  }

  const duration = options?.duration ?? 2.0;

  if (globalLenis) {
    if (prefersReducedMotion) {
      globalLenis.scrollTo(0, {
        duration: 0,
        immediate: true,
        onComplete: options?.onComplete,
      });
    } else {
      globalLenis.scrollTo(0, {
        duration,
        easing: (t) => Math.sin((t * Math.PI) / 2),
        onComplete: options?.onComplete,
      });
    }
  } else {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    if (options?.onComplete) {
      options.onComplete();
    }
  }
};

export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = (val?: number) => {
      const current = typeof val === 'number' ? val : (globalLenis ? globalLenis.scroll : window.scrollY || document.documentElement.scrollTop);
      setScrollY(current);
    };

    handleScroll();

    // Listen to Lenis custom subscriber
    const unsubscribe = subscribeToScroll((val) => {
      setScrollY(val);
    });

    // Native window scroll listener fallback
    window.addEventListener('scroll', () => handleScroll(), { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener('scroll', () => handleScroll());
    };
  }, []);

  return scrollY;
};

export const useSmoothScroll = () => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    globalLenis = lenis;

    lenis.on('scroll', (e: any) => {
      ScrollTrigger.update();
      const currentScroll = typeof e === 'number' ? e : e?.scroll ?? window.scrollY;
      scrollListeners.forEach((fn) => fn(currentScroll));
    });

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      globalLenis = null;
      ScrollTrigger.refresh();
    };
  }, []);
};
