import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logos/logo.png';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const lastScrollY = useRef(0);
  const location = useLocation();
  
  // Check current page for styling
  const isProgramsPage = location.pathname === '/programs';
  const isRegisterPage = location.pathname === '/register';
  const isLightPage = isProgramsPage || isRegisterPage;

  /* ──────────  scroll behaviour  ────────── */
  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setShowNavbar(current <= lastScrollY.current || current <= 50);
      setIsScrolled(current > 50);
      lastScrollY.current = current;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ──────────  lock body when mobile menu open  ────────── */
  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isOpen);
    return () => document.body.classList.remove('overflow-hidden');
  }, [isOpen]);

  return (
    <>
      {/* overlay when mobile menu open */}
      {isOpen && (
        <div
          className="fixed inset-0 backdrop-blur-sm bg-backdrop z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ─────────────  NAVBAR  ───────────── */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 px-6 md:px-16 flex items-center justify-between
          transition-all duration-300
          ${isScrolled ? 'bg-nav py-1 shadow-md' : 'bg-transparent py-6'}
          ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}
      >
        {/* logo */}
        <Link to="/" className="flex items-center relative w-28 md:w-36 h-12 md:h-16 transition-all duration-500">
          <img
            src={logo}
            alt="Chanuka Africa Logo"
            className={`w-full h-auto object-contain transition-all duration-500
              ${isScrolled ? 'scale-90 opacity-90' : 'scale-100 opacity-100'}`}
          />
        </Link>

        {/* desktop links */}
        <div
          className={`hidden md:flex space-x-10 font-light tracking-wide transition-all
            ${isScrolled ? 'text-sm' : 'text-base'}
            ${isLightPage ? 'text-primary' : 'text-white'}`}
        >
          {[
            ['/', 'Home'],
            ['/about', 'About'],
            ['/programs', 'Our Programs'],
            ['/contact', 'Contact Us'],
          ].map(([to, label]) => (
            <Link 
              key={to} 
              to={to} 
              className={`transition ${
                isLightPage 
                  ? 'hover:text-primary/80' 
                  : 'hover:text-primary'
              } ${location.pathname === to ? 'text-primary font-semibold' : ''}`}
            >
              {label}
            </Link>
          ))}
          
          {/* Register Button */}
          <Link 
            to="/register"
            className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
              isRegisterPage
                ? 'bg-primary/20 text-primary border border-primary'
                : isLightPage 
                  ? 'bg-primary text-surface hover:bg-primary/90' 
                  : 'bg-primary text-surface hover:bg-primary/90 hover:scale-105'
            }`}
          >
            Register
          </Link>
        </div>

        {/* mobile menu toggle */}
        <div className="md:hidden z-50">
          <button
            aria-label={isOpen ? 'close' : 'menu'}
            onClick={() => setIsOpen(!isOpen)}
            className="appearance-none bg-transparent p-0 m-0 focus:outline-none"
          >
            {isOpen ? (
              <X className={`w-6 h-6 transition-colors ${
                isLightPage ? 'text-primary' : 'text-white'
              }`} />
            ) : (
              <Menu className={`w-6 h-6 transition-colors ${
                isLightPage ? 'text-primary' : 'text-white'
              }`} />
            )}
          </button>
        </div>
      </nav>

      {/* ─────────────  MOBILE SLIDE‑OUT  ───────────── */}
      <div
        data-testid="mobile-nav"                                       
        className={`fixed top-0 right-0 bottom-0 w-2/3 min-h-screen bg-surface transform transition-transform
          duration-300 md:hidden shadow-lg z-50
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex justify-end p-6">
          <button
            aria-label="close"
            onClick={() => setIsOpen(false)}
            className="text-on-surface hover:text-gray-500 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col items-start pl-8 space-y-6 text-base font-light text-black">
          {[
            ['/', 'Home'],
            ['/about', 'About'],
            ['/programs', 'Our Programs'],
            ['/contact', 'Contact Us'],
          ].map(([to, label]) => (
            <Link
              key={to}
              to={to}
              onClick={() => setIsOpen(false)}
              className={`transition hover:text-primary ${
                location.pathname === to ? 'text-primary font-semibold' : ''
              }`}
            >
              {label}
            </Link>
          ))}
          
          {/* Mobile Register Button */}
          <Link
            to="/register"
            onClick={() => setIsOpen(false)}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 mt-4 ${
              isRegisterPage
                ? 'bg-primary/20 text-primary border border-primary'
                : 'bg-primary text-surface hover:bg-primary/90'
            }`}
          >
            {isRegisterPage ? 'Current Page' : 'Register Now'}
          </Link>
        </div>
      </div>

    </>
  );
}
