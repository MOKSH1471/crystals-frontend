import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealOptions {
  triggerRef?: React.RefObject<HTMLElement | null>;
  itemSelector?: string;
  stagger?: number; // default 0.1s (100ms)
  start?: string; // default "top 85%"
  duration?: number; // default 0.7s (700ms)
  y?: number; // default 24px
  ease?: string; // default "power2.out"
}

export const useScrollReveal = (options: ScrollRevealOptions = {}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const {
    triggerRef,
    itemSelector,
    stagger = 0.1,
    start = 'top 85%',
    duration = 0.7,
    y = 24,
    ease = 'power2.out',
  } = options;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetElement = triggerRef?.current || containerRef.current;

    if (!targetElement) return;

    // Accessibility: If user prefers reduced motion, skip GSAP and keep natural layout
    if (prefersReducedMotion) return;

    const targets = itemSelector
      ? targetElement.querySelectorAll(itemSelector)
      : [targetElement];

    if (!targets || targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        {
          opacity: 0,
          y,
          willChange: 'opacity, transform',
        },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          ease,
          scrollTrigger: {
            trigger: targetElement,
            start,
            toggleActions: 'play none none none',
            once: true,
          },
          onComplete: () => {
            // Remove will-change after animation finishes for performance
            targets.forEach((el) => {
              (el as HTMLElement).style.willChange = 'auto';
            });
          },
        }
      );
    }, targetElement);

    return () => {
      ctx.revert();
    };
  }, [triggerRef, itemSelector, stagger, start, duration, y, ease]);

  return containerRef;
};
