import { motion as Motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Globe, Users, Award, Heart } from 'lucide-react';

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us a message anytime",
    details: "info@chanuka.africa",
    color: "from-blue-500 to-blue-600",
    action: "mailto:info@chanuka.africa"
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Speak with our team directly",
    details: "+254 721 165282",
    color: "from-green-500 to-green-600",
    action: "tel:+254721165282"
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Come to our office",
    details: "Nairobi, Kenya",
    color: "from-purple-500 to-purple-600",
    action: "#"
  },
  {
    icon: Clock,
    title: "Office Hours",
    description: "When we're available",
    details: "Mon - Fri: 8AM - 6PM",
    color: "from-orange-500 to-orange-600",
    action: "#"
  }
];

const departments = [
  {
    name: "General Inquiries",
    email: "info@chanuka.africa",
    description: "General questions about our programs and services"
  },
  {
    name: "Programs & Training",
    email: "programs@chanuka.africa", 
    description: "Questions about Jijue, Jijenge, and Jiinue programs"
  },
  {
    name: "Partnerships",
    email: "partnerships@chanuka.africa",
    description: "Collaboration and partnership opportunities"
  },
  {
    name: "Volunteer Opportunities",
    email: "volunteer@chanuka.africa",
    description: "Join our team as a volunteer"
  }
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

export default function ContactInfo() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-surface via-primary/5 to-surface">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Section Header */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-h2-responsive font-heading text-on-surface mb-6">
            Get in <span className="text-primary">Touch</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-3xl mx-auto">
            We're here to help and answer any questions you might have. 
            Choose the best way to reach us based on your needs.
          </p>
        </Motion.div>

        {/* Contact Methods Grid */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {contactMethods.map((method, index) => (
            <Motion.div
              key={index}
              variants={fadeInUp}
              className="group"
            >
              <a
                href={method.action}
                className="block bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 text-center group-hover:border-primary/30"
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${method.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <method.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-heading text-on-surface mb-3">
                  {method.title}
                </h3>
                
                <p className="text-sm text-on-surface/70 mb-4">
                  {method.description}
                </p>
                
                <div className="text-lg font-semibold text-primary group-hover:text-primary/80 transition-colors duration-300">
                  {method.details}
                </div>
              </a>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Departments Section */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface text-center mb-12">
            Contact by <span className="text-primary">Department</span>
          </h3>
          
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {departments.map((dept, index) => (
              <Motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-start space-x-4">
                    <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-primary to-primary/80 group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="text-lg font-heading text-on-surface mb-2">
                        {dept.name}
                      </h4>
                      
                      <p className="text-sm text-on-surface/70 mb-3">
                        {dept.description}
                      </p>
                      
                      <a
                        href={`mailto:${dept.email}`}
                        className="text-primary font-semibold hover:text-primary/80 transition-colors duration-300"
                      >
                        {dept.email}
                      </a>
                    </div>
                  </div>
                </div>
              </Motion.div>
            ))}
          </Motion.div>
        </Motion.div>

        {/* Quick Stats */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-12"
        >
          <div className="text-center mb-8">
            <h3 className="text-h3-responsive font-heading text-on-surface mb-4">
              Why Choose <span className="text-primary">Chanuka?</span>
            </h3>
            <p className="text-p-responsive text-on-surface/70 max-w-2xl mx-auto">
              Join thousands of individuals who have transformed their lives through our programs.
            </p>
          </div>
          
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-on-surface mb-2">2,000+</div>
              <div className="text-sm text-on-surface/70">Lives Transformed</div>
            </Motion.div>
            
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-green-500 to-green-600 mb-4">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-on-surface mb-2">10+</div>
              <div className="text-sm text-on-surface/70">Years of Impact</div>
            </Motion.div>
            
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-purple-500 to-purple-600 mb-4">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-on-surface mb-2">50+</div>
              <div className="text-sm text-on-surface/70">Partnerships</div>
            </Motion.div>
            
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="inline-flex p-4 rounded-2xl bg-gradient-to-r from-pink-500 to-pink-600 mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-on-surface mb-2">4</div>
              <div className="text-sm text-on-surface/70">Core Units</div>
            </Motion.div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  );
}
