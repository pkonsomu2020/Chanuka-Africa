import { motion as Motion } from 'framer-motion';
import { Users, Building2, UserPlus, Award, Home, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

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

export default function RegistrationBanner() {
  const membershipTypes = [
    {
      icon: Users,
      title: "Individual Member",
      description: "Join as an individual to access our programs and community",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Building2,
      title: "Corporate Member",
      description: "Register your organization to partner with us",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <section className="relative min-h-[60vh] bg-gradient-to-br from-primary/10 via-surface to-primary/5 pt-24 pb-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-32 h-32 bg-primary rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-primary rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-primary rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Breadcrumb Navigation */}
        <Motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="pt-8 pb-4"
        >
          <nav className="flex items-center space-x-2 text-sm">
            <Link 
              to="/" 
              className="flex items-center text-on-surface/60 hover:text-primary transition-colors duration-200"
            >
              <Home className="w-4 h-4 mr-1" />
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-on-surface/40" />
            <span className="text-primary font-medium">Register</span>
          </nav>
        </Motion.div>
        
        {/* Header Section */}
        <Motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-2xl mb-6">
            <UserPlus className="w-12 h-12 text-primary" />
          </div>
          
          <h1 className="text-h1-responsive font-heading text-on-surface mb-6">
            Join <span className="text-primary">Chanuka Africa</span>
          </h1>
          
          <p className="text-p-responsive text-on-surface/70 max-w-3xl mx-auto mb-8">
            Become part of our mission to empower individuals and communities across Kenya. 
            Choose your membership type and start your journey of transformation with us.
          </p>

          {/* Quick Navigation Links */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Link 
              to="/programs"
              className="inline-flex items-center px-4 py-2 bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-lg text-on-surface hover:bg-surface hover:border-primary/50 transition-all duration-300"
            >
              View Our Programs
            </Link>
            <Link 
              to="/about"
              className="inline-flex items-center px-4 py-2 bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-lg text-on-surface hover:bg-surface hover:border-primary/50 transition-all duration-300"
            >
              Learn About Us
            </Link>
            <Link 
              to="/contact"
              className="inline-flex items-center px-4 py-2 bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-lg text-on-surface hover:bg-surface hover:border-primary/50 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-xl px-6 py-4">
              <div className="text-2xl font-heading font-bold text-primary">1000+</div>
              <div className="text-sm text-on-surface/70">Active Members</div>
            </div>
            <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-xl px-6 py-4">
              <div className="text-2xl font-heading font-bold text-primary">47</div>
              <div className="text-sm text-on-surface/70">Counties Reached</div>
            </div>
            <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-xl px-6 py-4">
              <div className="text-2xl font-heading font-bold text-primary">50+</div>
              <div className="text-sm text-on-surface/70">Partner Organizations</div>
            </div>
          </div>
        </Motion.div>

        {/* Membership Types */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {membershipTypes.map((type, index) => (
            <Motion.div
              key={index}
              variants={fadeInUp}
              className="group"
            >
              <div className="bg-surface/80 backdrop-blur-sm border border-surface/20 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center">
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${type.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <type.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-h3-responsive font-heading text-on-surface mb-4">
                  {type.title}
                </h3>
                
                <p className="text-p-responsive text-on-surface/70 leading-relaxed">
                  {type.description}
                </p>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Benefits Section */}
        <Motion.div
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="mt-16 text-center"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface mb-8">
            Membership <span className="text-primary">Benefits</span>
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Award, title: "Training Programs", desc: "Access to Jijue, Jijenge, and Jiinue programs" },
              { icon: Users, title: "Community Network", desc: "Connect with like-minded individuals" },
              { icon: Building2, title: "Partnership Opportunities", desc: "Collaborate on impactful projects" },
              { icon: UserPlus, title: "Leadership Development", desc: "Enhance your leadership skills" }
            ].map((benefit, index) => (
              <div key={index} className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                <benefit.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <h4 className="font-heading text-on-surface mb-2">{benefit.title}</h4>
                <p className="text-sm text-on-surface/70">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </Motion.div>
      </div>
    </section>
  );
}