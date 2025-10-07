import { motion as Motion } from 'framer-motion';
import { ArrowRight, Star, Users, Target } from 'lucide-react';
import youthImage from '../assets/youth.jpg';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
};

export default function AboutBanner() {
  return (
    <section className="relative w-full h-[937px] overflow-hidden font-heading" style={{ aspectRatio: '1920/937' }}>
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Motion.img
          src={youthImage}
          alt="Chanuka Youth Empowerment"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />
        <div className="absolute inset-0 bg-backdrop" />
        
        {/* Subtle background emblem similar to IEBC */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-96 h-96 bg-surface/5 rounded-full blur-3xl flex items-center justify-center">
            <div className="w-64 h-64 bg-surface/10 rounded-full blur-2xl flex items-center justify-center">
              <div className="w-32 h-32 bg-surface/15 rounded-full blur-xl"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Content - Centered like IEBC banner */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 md:px-24 text-surface text-center">
        
        {/* Main Heading - Large and prominent like IEBC */}
        <Motion.h1
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-6xl md:text-8xl font-heading font-bold mb-8 leading-tight"
        >
          About us
          <br />
        </Motion.h1>

        {/* Subtitle - Similar to IEBC tagline */}
        <Motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-3xl text-surface/90 max-w-5xl mx-auto mb-16 leading-relaxed font-light"
        >
          Your gateway to empowerment, transformation, and purposeful community development.
        </Motion.p>

        {/* CTA Buttons - Matching IEBC style */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6"
        >
          <button className="bg-surface text-primary px-12 py-6 rounded-2xl font-heading font-bold text-xl hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 shadow-2xl hover:shadow-3xl">
            <Users className="w-6 h-6" />
            <span>Join Our Mission</span>
            <ArrowRight className="w-6 h-6" />
          </button>
          <button className="border-2 border-surface text-surface px-12 py-6 rounded-2xl font-heading font-bold text-xl hover:bg-surface hover:text-primary transition-all duration-300 flex items-center justify-center space-x-3">
            <Target className="w-6 h-6" />
            <span>Learn More</span>
          </button>
        </Motion.div>
      </div>
    </section>
  );
}
