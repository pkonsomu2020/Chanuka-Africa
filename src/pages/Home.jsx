import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import OverviewSection from '../components/OverviewSection';
import MissionVisionSection from '../components/MissionVisionSection';
import ProgramsSection from '../components/ProgramsSection';
import AchievementsSection from '../components/AchievementsSection';
import TeamSection from '../components/TeamSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <OverviewSection />
      <MissionVisionSection />
      <ProgramsSection />
      <AchievementsSection />
      <TeamSection />
      <CTASection />
      <Footer />
    </>
  );
}
