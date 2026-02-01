'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import HeroSection from '@/components/sections/hero-section';
import AboutSection from '@/components/sections/about-section';
import IngredientsSection from '@/components/sections/ingredients-section';
import NutritionSection from '@/components/sections/nutrition-section';
import ReviewsSection from '@/components/sections/reviews-section';
import FaqSection from '@/components/sections/faq-section';
import CtaSection from '@/components/sections/cta-section';
import { drinkVariants, SCROLL_ANIMATION_HEIGHT } from '@/lib/drink-data';

export default function Home() {
  const [currentVariantIndex, setCurrentVariantIndex] = useState(0);
  const [theme, setTheme] = useState('dark');

  const currentVariant = drinkVariants[currentVariantIndex];

  useEffect(() => {
    document.documentElement.style.setProperty('--primary-hsl', currentVariant.themeColor);
  }, [currentVariant]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Header onThemeToggle={handleThemeToggle} currentTheme={theme} />
      <div className="w-full">
        <HeroSection
          currentVariantIndex={currentVariantIndex}
          setCurrentVariantIndex={setCurrentVariantIndex}
        />
        <div className="relative z-10 bg-background" style={{ marginTop: `-${SCROLL_ANIMATION_HEIGHT * 100}vh`}}>
          <AboutSection />
          <IngredientsSection />
          <NutritionSection />
          <ReviewsSection />
          <FaqSection />
          <CtaSection />
        </div>
      </div>
      <Footer />
    </main>
  );
}
