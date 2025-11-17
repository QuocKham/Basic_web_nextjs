"use client";

import React, { useState, useEffect } from 'react';

// Import các component của bạn
import Section from '../components/Section';
import Home from '../components/Home';
import Projects from '../components/Projects';
import About from '../components/About';
import Contact from '../components/Contact';
import BackToTopButton from '../components/BackToTopButton';

export default function PortfolioPage() {
    const [showBackToTop, setShowBackToTop] = useState(false);
    
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setShowBackToTop(true);
            } else {
                setShowBackToTop(false);
            }
        };
        window.addEventListener('scroll', handleScroll);

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

  return (
    <main>
      <Section id="home">
        <Home />
      </Section>
      <Section id="projects">
        <Projects />
      </Section>
      <Section id="about">
        <About />
      </Section>
      <Section id="contact">
        <Contact />
      </Section>
      

      <BackToTopButton isVisible={showBackToTop} />
    </main>
  );
}