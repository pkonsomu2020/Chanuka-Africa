import React from 'react';
import Navbar from '../components/Navbar';
import AboutBanner from '../components/AboutBanner';
import MissionVisionSection from '../components/MissionVisionSection';
import AchievementsSection from '../components/AchievementsSection';
import TeamSection from '../components/TeamSection';
import Footer from '../components/Footer';

export default function About() {
  return (
    <>
      <Navbar />
      <AboutBanner />
      <MissionVisionSection />
      <AchievementsSection />
      <TeamSection />
      <Footer />
    </>
  );
}
