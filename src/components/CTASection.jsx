import { motion as Motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, MapPin, Calendar, Users, Heart } from 'lucide-react';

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

export default function CTASection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-primary via-primary/90 to-primary/80 overflow-hidden">
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        <div className="absolute top-32 right-20 w-24 h-24 bg-white rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white rounded-full"></div>
        <div className="absolute bottom-32 right-1/3 w-20 h-20 bg-white rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Main CTA */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-h2-responsive font-heading text-white mb-6">
            Ready to <span className="text-yellow-300">Be Informed</span> and Lead Change?
          </h2>
          <p className="text-p-responsive text-white/90 max-w-3xl mx-auto mb-8">
            Join thousands of individuals who have transformed their lives through our 
            value-based training programs. Your journey of empowerment starts today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/register"
              className="bg-white text-primary px-8 py-4 rounded-xl font-heading font-bold hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Join Chanuka</span>
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="/programs"
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-heading font-semibold hover:bg-white hover:text-primary transition-all duration-300"
            >
              Learn More
            </a>
          </div>
        </Motion.div>

        {/* Quick Actions Grid */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          <Motion.div
            variants={fadeInUp}
            className="group"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-white/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-heading text-white mb-2">Join a Program</h3>
              <p className="text-sm text-white/80 mb-4">Start your journey with Jijue, Jijenge, or Jiinue</p>
              <a 
                href="/register"
                className="text-sm font-medium text-yellow-300 hover:text-yellow-200 transition-colors"
              >
                Join Now →
              </a>
            </div>
          </Motion.div>

          <Motion.div
            variants={fadeInUp}
            className="group"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-white/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-heading text-white mb-2">Volunteer</h3>
              <p className="text-sm text-white/80 mb-4">Make a difference in your community</p>
              <button className="text-sm font-medium text-yellow-300 hover:text-yellow-200 transition-colors">
                Get Involved →
              </button>
            </div>
          </Motion.div>

          <Motion.div
            variants={fadeInUp}
            className="group"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-white/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-heading text-white mb-2">Attend Events</h3>
              <p className="text-sm text-white/80 mb-4">Join our conferences and workshops</p>
              <button className="text-sm font-medium text-yellow-300 hover:text-yellow-200 transition-colors">
                View Events →
              </button>
            </div>
          </Motion.div>

          <Motion.div
            variants={fadeInUp}
            className="group"
          >
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-white/20 mb-4 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-heading text-white mb-2">Stay Connected</h3>
              <p className="text-sm text-white/80 mb-4">Get updates on our latest initiatives</p>
              <button className="text-sm font-medium text-yellow-300 hover:text-yellow-200 transition-colors">
                Subscribe →
              </button>
            </div>
          </Motion.div>
        </Motion.div>

        {/* Contact Information */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-h3-responsive font-heading text-white mb-4">
              Get in <span className="text-yellow-300">Touch</span>
            </h3>
            <p className="text-p-responsive text-white/90 max-w-2xl mx-auto">
              Have questions about our programs or want to partner with us? 
              We'd love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="inline-flex p-3 rounded-xl bg-white/20 mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-heading text-white mb-2">Email Us</h4>
              <p className="text-sm text-white/80">info@chanuka.africa</p>
            </div>

            <div className="text-center">
              <div className="inline-flex p-3 rounded-xl bg-white/20 mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-heading text-white mb-2">Call Us</h4>
              <p className="text-sm text-white/80">+254 721 165282</p>
            </div>

            <div className="text-center">
              <div className="inline-flex p-3 rounded-xl bg-white/20 mb-4">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-heading text-white mb-2">Visit Us</h4>
              <p className="text-sm text-white/80">Nairobi, Kenya</p>
            </div>
          </div>

          <div className="text-center mt-8">
            <a 
              href="/contact"
              className="bg-white text-primary px-8 py-4 rounded-xl font-heading font-bold hover:scale-105 transition-all duration-300 inline-block"
            >
              Contact Us Today
            </a>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
