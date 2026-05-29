import React from 'react';
import { HeroSection } from './HeroSection';
import { StatsSection } from './StatsSection';
import { FeaturedBooksSection } from './FeaturedBooksSection';
import { CategoriesSection } from './CategoriesSection';
import { AboutSection } from './AboutSection';
import { NewsSection } from './NewsSection';
import { CTABanner } from './CTABanner';

const HomePage: React.FC = () => (
  <>
    <HeroSection />
    <StatsSection />
    <FeaturedBooksSection />
    <CategoriesSection />
    <AboutSection />
    <NewsSection />
    <CTABanner />
  </>
);

export default HomePage;
