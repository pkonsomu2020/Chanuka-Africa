import { motion as Motion } from 'framer-motion';
import { Mail, Phone, MapPin, MessageCircle, Users, Heart } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function ContactBanner() {
  return (
    <section className="relative w-full h-[937px] overflow-hidden font-heading" style={{ aspectRatio: '1920/937' }}>
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-primary/80" />
        
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-32 h-32 bg-surface/10 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-24 h-24 bg-surface/5 rounded-full animate-bounce"></div>
          <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-surface/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-surface/5 rounded-full animate-bounce"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 md:px-24 text-surface text-center">
        
        {/* Badge */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="inline-flex items-center space-x-2 bg-surface/20 backdrop-blur-sm border border-surface/30 rounded-full px-6 py-3 mb-8"
        >
          <MessageCircle className="w-5 h-5 text-yellow-300" />
          <span className="text-sm font-semibold text-surface">Get In Touch</span>
          <MessageCircle className="w-5 h-5 text-yellow-300" />
        </Motion.div>

        {/* Main Heading */}
        <Motion.h1
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-6xl md:text-8xl font-heading font-bold mb-8 leading-tight"
        >
          Let's Connect
          <br />
          <span className="text-yellow-300">Together</span>
        </Motion.h1>

        {/* Subtitle */}
        <Motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-3xl text-surface/90 max-w-5xl mx-auto mb-16 leading-relaxed font-light"
        >
          Ready to join our mission? Have questions about our programs? 
          We'd love to hear from you and explore how we can work together.
        </Motion.p>

        {/* Quick Contact Stats */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
        >
          <Motion.div variants={fadeInUp} className="text-center">
            <div className="inline-flex p-4 rounded-2xl bg-surface/20 mb-4">
              <Mail className="w-8 h-8 text-surface" />
            </div>
            <div className="text-2xl font-bold text-surface mb-2">24/7</div>
            <div className="text-sm text-surface/80">Email Support</div>
          </Motion.div>
          <Motion.div variants={fadeInUp} className="text-center">
            <div className="inline-flex p-4 rounded-2xl bg-surface/20 mb-4">
              <Phone className="w-8 h-8 text-surface" />
            </div>
            <div className="text-2xl font-bold text-surface mb-2">Mon-Fri</div>
            <div className="text-sm text-surface/80">Phone Support</div>
          </Motion.div>
          <Motion.div variants={fadeInUp} className="text-center">
            <div className="inline-flex p-4 rounded-2xl bg-surface/20 mb-4">
              <MapPin className="w-8 h-8 text-surface" />
            </div>
            <div className="text-2xl font-bold text-surface mb-2">Nairobi</div>
            <div className="text-sm text-surface/80">Our Location</div>
          </Motion.div>
          <Motion.div variants={fadeInUp} className="text-center">
            <div className="inline-flex p-4 rounded-2xl bg-surface/20 mb-4">
              <Users className="w-8 h-8 text-surface" />
            </div>
            <div className="text-2xl font-bold text-surface mb-2">50+</div>
            <div className="text-sm text-surface/80">Partners</div>
          </Motion.div>
        </Motion.div>

        {/* CTA Buttons */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button className="bg-surface text-primary px-12 py-6 rounded-2xl font-heading font-bold text-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 shadow-2xl hover:shadow-3xl">
            <Mail className="w-6 h-6" />
            <span>Send Message</span>
          </button>
          <button className="border-2 border-surface text-surface px-12 py-6 rounded-2xl font-heading font-bold text-xl hover:bg-surface hover:text-primary transition-all duration-300 flex items-center justify-center space-x-3">
            <Phone className="w-6 h-6" />
            <span>Call Now</span>
          </button>
        </Motion.div>
      </div>
    </section>
  );
}
