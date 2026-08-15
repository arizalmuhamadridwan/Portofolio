'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import FeaturedProjects from '@/sections/FeaturedProjects';
import OtherProjects from '@/sections/OtherProjects';
import Experience from '@/sections/Experience';
import Certifications from '@/sections/Certifications';
import Skills from '@/sections/Skills';
import Contact from '@/sections/Contact';

// Lazy-load cursor trail (non-critical)
const CursorTrail = dynamic(() => import('@/components/CursorTrail'), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <CursorTrail />
      <Navbar />
      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        <OtherProjects />
        <Experience />
        <Certifications />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
