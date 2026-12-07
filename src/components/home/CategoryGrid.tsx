import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { TiltCard } from '../common/TiltCard';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { FadeContent } from '../common/FadeContent';
import { ShinyText } from '../common/ShinyText';


const categories = [
  {
    title: 'Crystal Bracelets',
    slug: 'bracelets',
    description: 'Natural healing gemstones for daily wearable energy & chakra balance.',
    image: '/images/original/rose bracelet.jpeg',
    itemCount: '9 Sacred Pieces',
  },
  {
    title: 'Pyrite Frames',
    slug: 'pyrite-frames',
    description: 'Gold-veined Vastu & Vedic sacred wall art for prosperity and success.',
    image: '/images/original/seven horses frame.jpeg',
    itemCount: '5 Sacred Pieces',
  },
  {
    title: 'Shri Yantra Pyramids',
    slug: 'pyramids',
    description: 'Energized orgonite pyramids to amplify prana and deflect EMF waves.',
    image: '/images/original/pyramid.jpeg',
    itemCount: 'Vedic Geometry',
  },
  {
    title: '7 Chakra Gem Trees',
    slug: 'gem-trees',
    description: 'Golden brass wire bonsai trees with genuine crystal abundance leaves.',
    image: '/images/original/gem tree.jpeg',
    itemCount: '300 Beads',
  },
  {
    title: 'Raw Pyrite Clusters',
    slug: 'raw-pyrites',
    description: 'Uncut cubic brassy golden mineral specimens for work desks and altars.',
    image: '/images/original/pyrite bracelet.jpeg',
    itemCount: 'Raw Minerals',
  },
  {
    title: 'Sacred Key Chains',
    slug: 'key-chains',
    description: 'Engraved Ganesha, Lakshmi & Hanuman pyrite talismans for daily travel.',
    image: '/images/original/ganesh ji keychain.png',
    itemCount: '5 Charms',
  },
  {
    title: 'Pyrite Anklets',
    slug: 'anklets',
    description: 'Delicate micro-faceted golden beads for root grounding and subtle aura.',
    image: '/images/original/anklet.jpeg',
    itemCount: 'Root Alignment',
  },
];

export const CategoryGrid: React.FC = () => {
  const navigate = useNavigate();
  const sectionRef = useScrollReveal({
    itemSelector: '.category-reveal-card',
    stagger: 0.09,
    start: 'top 85%',
    duration: 0.7,
    y: 24,
    ease: 'power2.out',
  });

  return (
    <section ref={sectionRef} style={{ padding: '5rem 0' }}>
      <div className="container">
        {/* Section Header */}
        <FadeContent direction="up" distance={20} duration={650}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--gold-deep)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              <ShinyText text="Sacred Taxonomy" speed={3} />
            </span>
            <h2 className="section-heading" style={{ marginTop: '0.5rem', marginBottom: '0.75rem' }}>
              Curated by Energy & Intention
            </h2>
            <p style={{ color: 'var(--stone-muted)', fontSize: '1rem', maxWidth: '580px', margin: '0 auto' }}>
              Explore genuine minerals categorized by sacred geometry, wearable healing, and environmental blessing.
            </p>
          </div>
        </FadeContent>


        {/* 8 Categories Grid with Staggered Scroll Reveal */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {categories.map((cat) => (
            <div key={cat.slug} className="category-reveal-card">
              <TiltCard
                onClick={() => navigate(`/shop?category=${cat.slug}`)}
                style={{ cursor: 'pointer', overflow: 'hidden', padding: 0 }}
              >
                <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                  <img
                    src={cat.image}
                    alt={cat.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 40%, rgba(30, 26, 18, 0.7) 100%)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '14px',
                      background: 'var(--ivory-card)',
                      backdropFilter: 'blur(4px)',
                      padding: '4px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--ink)',
                    }}
                  >
                    {cat.itemCount}
                  </span>
                </div>

                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', color: 'var(--ink)', margin: 0 }}>
                      {cat.title}
                    </h3>
                    <ArrowUpRight size={18} style={{ color: 'var(--gold-primary)' }} />
                  </div>
                  <p style={{ color: 'var(--stone-muted)', fontSize: '0.8125rem', lineHeight: '1.5' }}>
                    {cat.description}
                  </p>
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
