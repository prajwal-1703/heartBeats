import React from 'react';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import GuruSection from '../components/home/GuruSection';
import TraditionSection from '../components/home/TraditionSection';

import CoursesPreview from '../components/home/CoursesPreview';
import TestimonialsSection from '../components/home/TestimonialsSection';
import GlobalStudentsSection from '../components/home/GlobalStudentsSection';
import CTASection from '../components/home/CTASection';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <GuruSection />
      <TraditionSection />

      <CoursesPreview />
      <TestimonialsSection />
      <GlobalStudentsSection />
      <CTASection />
    </div>
  );
}