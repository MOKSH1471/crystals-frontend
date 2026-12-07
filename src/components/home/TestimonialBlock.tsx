import React from 'react';
import { Star, Quote } from 'lucide-react';
import { GoldThread } from '../common/GoldThread';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export const TestimonialBlock: React.FC = () => {
  const sectionRef = useScrollReveal({
    itemSelector: '.testimonial-reveal-item',
    stagger: 0.1,
    start: 'top 85%',
    duration: 0.7,
    y: 24,
    ease: 'power2.out',
  });

  return (
    <section ref={sectionRef} style={{ padding: '6rem 0', background: 'var(--ivory-base)', textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: '840px' }}>
        <div className="testimonial-reveal-item" style={{ color: 'var(--gold-primary)', display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <Quote size={42} style={{ opacity: 0.7 }} />
        </div>

        <blockquote
          className="testimonial-reveal-item"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.4rem, 2.75vw, 2.15rem)',
            fontStyle: 'italic',
            lineHeight: '1.45',
            color: 'var(--ink)',
            marginBottom: '2rem',
            fontWeight: 300,
          }}
        >
          "The moment I unwrapped the Seven Horses Pyrite Frame, the entire room felt lighter and distinctly charged. My rose quartz bracelet feels like a daily energetic embrace."
        </blockquote>

        <div className="testimonial-reveal-item" style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '0.75rem' }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} size={18} style={{ fill: 'var(--gold-primary)', color: 'var(--gold-primary)' }} />
          ))}
        </div>

        <div className="testimonial-reveal-item">
          <p style={{ fontWeight: 600, fontSize: '0.9375rem', color: 'var(--ink)' }}>
            Mia K. · Verified Collector
          </p>
          <span style={{ fontSize: '0.8125rem', color: 'var(--stone-muted)' }}>
            Purchased 7 Horses Pyrite Frame & Rose Quartz Bracelet
          </span>
        </div>

        <div className="testimonial-reveal-item" style={{ marginTop: '2rem' }}>
          <GoldThread variant="center" />
        </div>
      </div>
    </section>
  );
};

export default TestimonialBlock;
