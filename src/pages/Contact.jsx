import React from 'react';
import Navbar from '../components/Navbar';
import ContactBanner from '../components/ContactBanner';
import ContactInfo from '../components/ContactInfo';
import ContactForm from '../components/ContactForm';
import LocationMap from '../components/LocationMap';
import SocialEngagement from '../components/SocialEngagement';
import Footer from '../components/Footer';

export default function Contact() {
  return (
    <>
      <Navbar />
      <ContactBanner />
      <ContactInfo />
      <ContactForm />
      <LocationMap />
      <SocialEngagement />
      <Footer />
    </>
  );
}
