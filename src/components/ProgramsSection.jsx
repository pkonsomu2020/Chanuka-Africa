import { motion as Motion } from 'framer-motion';
import { ArrowRight, Users, Target, Briefcase, BookOpen, Lightbulb, TrendingUp } from 'lucide-react';

const programs = [
  {
    name: "Jijue",
    subtitle: "Self-Discovery Journey",
    description: "This value-based training targets teens and young adults in their various transitional stages, guiding them through their self-discovery journey and personal growth.",
    icon: BookOpen,
    color: "from-blue-500 to-blue-600",
    bgColor: "from-blue-50 to-blue-100",
    target: "Teens & Young Adults",
    duration: "3-6 months",
    features: ["Self-awareness", "Identity formation", "Life transitions", "Personal growth"]
  },
  {
    name: "Jijenge", 
    subtitle: "Self-Reliance Journey",
    description: "This value-based training targets young adults, guiding them toward their journey of self-reliance and independence.",
    icon: Target,
    color: "from-green-500 to-green-600", 
    bgColor: "from-green-50 to-green-100",
    target: "Young Adults",
    duration: "6-12 months",
    features: ["Financial literacy", "Career development", "Leadership skills", "Entrepreneurship"]
  },
  {
    name: "Jiinue",
    subtitle: "Self-Management Journey", 
    description: "This value-based training targets professionals and entrepreneurs towards a journey of self-management and excellence.",
    icon: Briefcase,
    color: "from-purple-500 to-purple-600",
    bgColor: "from-purple-50 to-purple-100", 
    target: "Professionals & Entrepreneurs",
    duration: "12+ months",
    features: ["Strategic thinking", "Team leadership", "Business development", "Mentorship"]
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
      staggerChildren: 0.2
    }
  }
};

export default function ProgramsSection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-primary/5 via-surface to-primary/10">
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
            Our <span className="text-primary">Programs</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-3xl mx-auto mb-8">
            Three transformative programs designed to guide individuals through different 
            stages of their personal and professional development journey.
          </p>
          
          {/* Program Journey Visual */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-sm font-medium text-on-surface">Jijue</span>
            </div>
            <ArrowRight className="w-4 h-4 text-on-surface/50" />
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm font-medium text-on-surface">Jijenge</span>
            </div>
            <ArrowRight className="w-4 h-4 text-on-surface/50" />
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-sm font-medium text-on-surface">Jiinue</span>
            </div>
          </div>
        </Motion.div>

        {/* Programs Grid */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-3 gap-8"
        >
          {programs.map((program, index) => (
            <Motion.div
              key={index}
              variants={fadeInUp}
              className="group relative"
            >
              <div className={`relative bg-gradient-to-br ${program.bgColor} border border-surface/20 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden`}>
                
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <div className={`w-full h-full bg-gradient-to-br ${program.color} rounded-full transform translate-x-8 -translate-y-8`}></div>
                </div>
                
                {/* Header */}
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${program.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <program.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-h3-responsive font-heading text-on-surface mb-2">
                    {program.name}
                  </h3>
                  
                  <p className="text-lg font-medium text-primary mb-4">
                    {program.subtitle}
                  </p>
                  
                  <p className="text-p-responsive text-on-surface/80 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                </div>

                {/* Program Details */}
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-on-surface/60">Target Group:</span>
                    <span className="font-medium text-on-surface">{program.target}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-on-surface/60">Duration:</span>
                    <span className="font-medium text-on-surface">{program.duration}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="relative z-10 mt-6">
                  <h4 className="text-sm font-semibold text-on-surface mb-3">Key Focus Areas:</h4>
                  <div className="flex flex-wrap gap-2">
                    {program.features.map((feature, featureIndex) => (
                      <span
                        key={featureIndex}
                        className="px-3 py-1 bg-surface/60 text-xs font-medium text-on-surface rounded-full border border-surface/20"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="relative z-10 mt-8">
                  <button className={`w-full py-3 px-6 bg-gradient-to-r ${program.color} text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2`}>
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Bottom CTA */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8">
            <h3 className="text-h3-responsive font-heading text-on-surface mb-4">
              Ready to Begin Your Journey?
            </h3>
            <p className="text-p-responsive text-on-surface/70 mb-6 max-w-2xl mx-auto">
              Join thousands of individuals who have transformed their lives through our 
              value-based training programs. Your journey of self-discovery starts here.
            </p>
            <button className="btn-primary-gradient px-8 py-4 rounded-xl font-heading font-semibold text-surface hover:scale-105 transition-all duration-300">
              Get Started Today
            </button>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
