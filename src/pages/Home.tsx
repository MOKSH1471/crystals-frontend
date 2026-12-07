import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { ImmersiveShowcase } from '../components/home/ImmersiveShowcase';
import { FeaturedRail } from '../components/home/FeaturedRail';
import { CraftStory } from '../components/home/CraftStory';
import { TestimonialBlock } from '../components/home/TestimonialBlock';

export const Home: React.FC = () => {
  return (
    <main>
      <HeroSection />
      <CategoryGrid />
      <ImmersiveShowcase />
      <FeaturedRail />
      <CraftStory />
      <TestimonialBlock />
    </main>
  );
};

export default Home;

