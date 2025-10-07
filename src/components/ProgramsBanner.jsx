import { motion as Motion } from 'framer-motion';
import { BookOpen, Target, Briefcase, ArrowDown, Star, Users, Award, Flag, Building, Vote } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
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

export default function ProgramsBanner() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary/10 via-surface to-primary/5 overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-primary/5 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-primary/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-primary/5 rounded-full animate-bounce"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-16 pt-24 pb-20">
        
        {/* Hero Content */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <Motion.div variants={fadeInUp} className="mb-8">
            <div className="inline-flex items-center space-x-2 mb-6">
              <Star className="w-6 h-6 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Programs</span>
              <Star className="w-6 h-6 text-primary" />
            </div>
            
            <h1 className="text-h1-responsive font-heading text-on-surface mb-6">
              Transform Your Life Through <span className="text-primary">Value-Based Training</span>
            </h1>
            
            <p className="text-p-responsive text-on-surface/70 max-w-4xl mx-auto mb-8">
              Discover our six transformative programs designed to guide you through different 
              stages of personal and professional development. From self-discovery to civic engagement, 
              we provide the tools and support you need to awaken your potential.
            </p>
          </Motion.div>

          {/* Program Icons Preview */}
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-12"
          >
            <Motion.div
              variants={fadeInUp}
              className="group text-center"
            >
              <div className="inline-flex p-6 rounded-3xl bg-gradient-to-r from-blue-500 to-blue-600 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <BookOpen className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-lg font-heading text-on-surface mb-2">Jijue</h3>
              <p className="text-sm text-on-surface/70">Self-Discovery</p>
            </Motion.div>

            <Motion.div
              variants={fadeInUp}
              className="group text-center"
            >
              <div className="inline-flex p-6 rounded-3xl bg-gradient-to-r from-green-500 to-green-600 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Target className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-lg font-heading text-on-surface mb-2">Jijenge</h3>
              <p className="text-sm text-on-surface/70">Self-Reliance</p>
            </Motion.div>

            <Motion.div
              variants={fadeInUp}
              className="group text-center"
            >
              <div className="inline-flex p-6 rounded-3xl bg-gradient-to-r from-purple-500 to-purple-600 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Briefcase className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-lg font-heading text-on-surface mb-2">Jiinue</h3>
              <p className="text-sm text-on-surface/70">Self-Management</p>
            </Motion.div>

            <Motion.div
              variants={fadeInUp}
              className="group text-center"
            >
              <div className="inline-flex p-6 rounded-3xl bg-gradient-to-r from-red-500 to-red-600 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Flag className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-lg font-heading text-on-surface mb-2">Mzalendo</h3>
              <p className="text-sm text-on-surface/70">Patriotism</p>
            </Motion.div>

            <Motion.div
              variants={fadeInUp}
              className="group text-center"
            >
              <div className="inline-flex p-6 rounded-3xl bg-gradient-to-r from-orange-500 to-orange-600 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Building className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-lg font-heading text-on-surface mb-2">SEED</h3>
              <p className="text-sm text-on-surface/70">Entrepreneurship</p>
            </Motion.div>

            <Motion.div
              variants={fadeInUp}
              className="group text-center"
            >
              <div className="inline-flex p-6 rounded-3xl bg-gradient-to-r from-indigo-500 to-indigo-600 mb-4 group-hover:scale-110 transition-transform duration-300 shadow-xl">
                <Vote className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-lg font-heading text-on-surface mb-2">Siasa Poa</h3>
              <p className="text-sm text-on-surface/70">Civic Education</p>
            </Motion.div>
          </Motion.div>

          {/* Stats */}
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
          >
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2,000+</div>
              <div className="text-sm text-on-surface/70">Lives Transformed</div>
            </Motion.div>
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">10+</div>
              <div className="text-sm text-on-surface/70">Years Experience</div>
            </Motion.div>
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-on-surface/70">Success Rate</div>
            </Motion.div>
            <Motion.div variants={fadeInUp} className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">6</div>
            <div className="text-sm text-on-surface/70">Core Programs</div>
            </Motion.div>
          </Motion.div>

          {/* Scroll Indicator */}
          <Motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="flex flex-col items-center space-y-2"
          >
            <span className="text-sm text-on-surface/60">Explore Our Programs</span>
            <Motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowDown className="w-6 h-6 text-primary" />
            </Motion.div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}
