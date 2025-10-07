import { motion as Motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';
import { useState } from 'react';

const footerLinks = {
  about: [
    { name: 'Our Story', href: '/about' },
    { name: 'Mission & Vision', href: '/about#mission' },
    { name: 'Our Team', href: '/about#team' },
    { name: 'Impact', href: '/about#impact' }
  ],
  programs: [
    { name: 'Jijue', href: '/programs#jijue' },
    { name: 'Jijenge', href: '/programs#jijenge' },
    { name: 'Jiinue', href: '/programs#jiinue' },
    { name: 'All Programs', href: '/programs' }
  ],
  support: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Volunteer', href: '/volunteer' },
    { name: 'Donate', href: '/donate' }
  ]
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/chanukaafrica' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/chanukaafrica' },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/chanukaafrica' },
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/chanukaafrica' }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-gradient-to-br from-surface via-surface/95 to-surface/90 text-on-surface">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 right-10 w-32 h-32 bg-primary rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-primary rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-primary rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Main Footer Content */}
        <div className="py-16">
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid lg:grid-cols-4 gap-8"
          >
            
            {/* Brand Section */}
            <Motion.div variants={fadeInUp} className="lg:col-span-1">
              <div className="mb-6">
                <h3 className="text-2xl font-heading font-bold text-primary mb-4">
                  Chanuka Africa
                </h3>
                <p className="text-p-responsive text-on-surface/80 leading-relaxed mb-6">
                  Empowering individuals to wake up and lead change through value-based 
                  training programs. Founded in 2013, we're building an empowered, 
                  proactive, and innovative society.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="text-sm text-on-surface/80">info@chanuka.africa</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="text-sm text-on-surface/80">+254 721 165282</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-sm text-on-surface/80">Nairobi, Kenya</span>
                </div>
              </div>
            </Motion.div>

            {/* About Links */}
            <Motion.div variants={fadeInUp}>
              <h4 className="text-lg font-heading text-on-surface mb-6">About Us</h4>
              <ul className="space-y-3">
                {footerLinks.about.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-sm text-on-surface/80 hover:text-primary transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </Motion.div>

            {/* Programs Links */}
            <Motion.div variants={fadeInUp}>
              <h4 className="text-lg font-heading text-on-surface mb-6">Our Programs</h4>
              <ul className="space-y-3">
                {footerLinks.programs.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-sm text-on-surface/80 hover:text-primary transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </Motion.div>

            {/* Support & Newsletter */}
            <Motion.div variants={fadeInUp}>
              <h4 className="text-lg font-heading text-on-surface mb-6">Get Involved</h4>
              <ul className="space-y-3 mb-6">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-sm text-on-surface/80 hover:text-primary transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Newsletter Signup */}
              <div>
                <h5 className="text-sm font-semibold text-on-surface mb-3">Stay Updated</h5>
                <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 bg-on-surface/10 border border-on-surface/20 rounded-lg text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                  <button
                    type="submit"
                    className="w-full bg-primary text-surface px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors duration-300"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </Motion.div>
          </Motion.div>
        </div>

        {/* Social Links */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="border-t border-on-surface/20 py-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex space-x-6 mb-4 md:mb-0">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-on-surface/10 rounded-lg hover:bg-primary hover:text-surface transition-all duration-300 hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            
            <p className="text-sm text-on-surface/60">
              © 2025 Chanuka Association. All rights reserved.
            </p>
          </div>
        </Motion.div>

        {/* Back to Top Button */}
        <Motion.button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 bg-primary text-surface rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-50"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowUp className="w-5 h-5" />
        </Motion.button>
      </div>
    </footer>
  );
}
