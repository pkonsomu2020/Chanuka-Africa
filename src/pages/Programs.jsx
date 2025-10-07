import React from 'react';
import Navbar from '../components/Navbar';
import ProgramsBanner from '../components/ProgramsBanner';
import EnhancedProgramsSection from '../components/EnhancedProgramsSection';
import ProgramJourney from '../components/ProgramJourney';
import ProgramFAQ from '../components/ProgramFAQ';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function Programs() {
  return (
    <>
      <Navbar />
      <ProgramsBanner />
      <EnhancedProgramsSection />
      <ProgramJourney />
      <ProgramFAQ />
      <CTASection />
      <Footer />
    </>
  );
}
