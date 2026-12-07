import React, { useRef, useEffect, useState, useMemo } from 'react';
import './BlurText.css';

export interface BlurTextProps extends React.HTMLAttributes<HTMLElement> {
  text: string;
  delay?: number;
  duration?: number;
  easing?: string;
  threshold?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  className?: string;
  style?: React.CSSProperties;
}

export const BlurText: React.FC<BlurTextProps> = ({
  text,
  delay = 50,
  duration = 600,
  easing = 'cubic-bezier(0.16, 1, 0.3, 1)',
  threshold = 0.1,
  as: Component = 'div',
  className = '',
  style,
  ...rest
}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setInView(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Component
      ref={ref as any}
      className={`blur-text ${inView ? 'blur-text--in-view' : ''} ${className}`.trim()}
      style={style}
      {...rest}
    >

      {words.map((word, index) => (
        <span
          key={index}
          className="blur-text__word"
          style={{
            transitionDuration: `${duration}ms`,
            transitionTimingFunction: easing,
            transitionDelay: `${index * delay}ms`,
            marginRight: index < words.length - 1 ? '0.3em' : 0,
          }}
        >
          {word}
        </span>
      ))}
    </Component>
  );
};

export default BlurText;
