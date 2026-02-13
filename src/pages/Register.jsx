import React from 'react';
import Navbar from '../components/Navbar';
import RegistrationBanner from '../components/RegistrationBanner';
import RegistrationForm from '../components/RegistrationForm';
import Footer from '../components/Footer';

export default function Register() {
  // Set page title
  React.useEffect(() => {
    document.title = 'Register - Chanuka Africa';
  }, []);

  return (
    <>
      <Navbar />
      <RegistrationBanner />
      <RegistrationForm />
      <Footer />
    </>
  );
}