import { motion as Motion } from 'framer-motion';
import { ArrowRight, Users, Target, Briefcase, BookOpen, Lightbulb, TrendingUp, Clock, Award, CheckCircle, Star, Play, Pause, Heart, Globe, Shield, Flag, Building, Vote } from 'lucide-react';
import { useState, useEffect } from 'react';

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
    features: ["Self-awareness", "Identity formation", "Life transitions", "Personal growth"],
    outcomes: ["Enhanced self-confidence", "Clear life direction", "Improved relationships", "Better decision-making"],
    modules: [
      "Understanding Your Values",
      "Identity & Purpose Discovery", 
      "Emotional Intelligence",
      "Goal Setting & Planning",
      "Communication Skills",
      "Leadership Foundations"
    ],
    testimonials: [
      "Jijue helped me understand who I really am and what I want from life.",
      "The program gave me the confidence to pursue my dreams."
    ]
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
    features: ["Financial literacy", "Career development", "Leadership skills", "Entrepreneurship"],
    outcomes: ["Financial independence", "Career advancement", "Leadership capabilities", "Entrepreneurial mindset"],
    modules: [
      "Financial Planning & Management",
      "Career Development Strategies",
      "Leadership & Team Building",
      "Entrepreneurship Fundamentals",
      "Networking & Professional Skills",
      "Project Management"
    ],
    testimonials: [
      "Jijenge taught me how to be financially independent and build my career.",
      "I started my own business after completing this program."
    ]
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
    features: ["Strategic thinking", "Team leadership", "Business development", "Mentorship"],
    outcomes: ["Strategic leadership", "Business growth", "Team excellence", "Mentorship skills"],
    modules: [
      "Strategic Planning & Execution",
      "Advanced Leadership",
      "Business Development",
      "Mentorship & Coaching",
      "Change Management",
      "Innovation & Creativity"
    ],
    testimonials: [
      "Jiinue transformed me into a strategic leader who can drive change.",
      "I now mentor others and have grown my business exponentially."
    ]
  },
  {
    name: "Mzalendo",
    subtitle: "Patriotism & Constitutional Values",
    description: "A patriotism program based on Chapter Six of our constitution that targets all Kenyans and seeks to instill values in them to love their country and uphold the constitution.",
    icon: Flag,
    color: "from-red-500 to-red-600",
    bgColor: "from-red-50 to-red-100",
    target: "All Kenyans",
    duration: "6-9 months",
    features: ["Constitutional awareness", "Patriotism values", "National unity", "Civic responsibility"],
    outcomes: ["Enhanced patriotism", "Constitutional awareness", "National pride", "Civic engagement"],
    modules: [
      "Understanding Chapter Six",
      "Constitutional Rights & Duties",
      "National Values & Principles",
      "Civic Responsibility",
      "National Unity & Cohesion",
      "Leadership & Integrity"
    ],
    testimonials: [
      "Mzalendo helped me understand my role as a Kenyan citizen.",
      "I now actively participate in nation-building activities."
    ]
  },
  {
    name: "SEED",
    subtitle: "Sustainable Entrepreneurship Development",
    description: "A value-based blended entrepreneurship program that seeks to raise a crop of entrepreneurs that run sustainable and scalable enterprises.",
    icon: Building,
    color: "from-orange-500 to-orange-600",
    bgColor: "from-orange-50 to-orange-100",
    target: "Aspiring Entrepreneurs",
    duration: "9-12 months",
    features: ["Business planning", "Financial management", "Market research", "Sustainability practices"],
    outcomes: ["Successful business launch", "Financial sustainability", "Market penetration", "Scalable operations"],
    modules: [
      "Business Model Development",
      "Market Research & Analysis",
      "Financial Planning & Management",
      "Marketing & Sales Strategies",
      "Operations & Supply Chain",
      "Sustainability & Growth"
    ],
    testimonials: [
      "SEED gave me the tools to start and grow my business sustainably.",
      "I now run a profitable and scalable enterprise."
    ]
  },
  {
    name: "Siasa Poa",
    subtitle: "Electoral Civic Education",
    description: "A value-based electoral civic education program that seeks to educate and inform the voter to make informed and objective decisions during the electoral process.",
    icon: Vote,
    color: "from-indigo-500 to-indigo-600",
    bgColor: "from-indigo-50 to-indigo-100",
    target: "All Voters",
    duration: "3-6 months",
    features: ["Electoral education", "Voter awareness", "Democratic participation", "Objective decision-making"],
    outcomes: ["Informed voting", "Democratic participation", "Civic awareness", "Objective political analysis"],
    modules: [
      "Electoral Process Understanding",
      "Voter Rights & Responsibilities",
      "Political Party Analysis",
      "Candidate Evaluation",
      "Democratic Principles",
      "Civic Engagement"
    ],
    testimonials: [
      "Siasa Poa helped me make informed decisions during elections.",
      "I now understand the importance of my vote in democracy."
    ]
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

export default function EnhancedProgramsSection() {
  const [activeProgram, setActiveProgram] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setActiveProgram((prev) => (prev + 1) % programs.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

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
            Our <span className="text-primary">Transformative Programs</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-4xl mx-auto mb-8">
            Six comprehensive programs designed to guide you through different stages of your 
            personal and professional development journey. From self-discovery to civic engagement, 
            our programs create a complete transformation pathway for individuals and communities.
          </p>
          
          {/* Interactive Program Selector */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-2 px-6 py-3 bg-primary text-surface rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isPlaying ? 'Pause' : 'Play'} Tour</span>
            </button>
            
            <div className="flex space-x-2">
              {programs.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveProgram(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeProgram ? 'bg-primary scale-125' : 'bg-on-surface/30 hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </Motion.div>

        {/* Enhanced Programs Grid */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {programs.map((program, index) => (
            <Motion.div
              key={index}
              variants={fadeInUp}
              className={`group relative transition-all duration-500 ${
                index === activeProgram ? 'scale-105 z-10' : 'scale-100'
              }`}
            >
              <div className={`relative bg-gradient-to-br ${program.bgColor} border-2 rounded-3xl p-8 shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden ${
                index === activeProgram ? 'border-primary shadow-primary/20' : 'border-surface/20 hover:border-primary/30'
              }`}>
                
                {/* Background Pattern */}
                <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
                  <div className={`w-full h-full bg-gradient-to-br ${program.color} rounded-full transform translate-x-8 -translate-y-8`}></div>
                </div>
                
                {/* Active Indicator */}
                {index === activeProgram && (
                  <div className="absolute top-4 right-4">
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                  </div>
                )}
                
                {/* Header */}
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${program.color} mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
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
                <div className="relative z-10 space-y-4 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-on-surface/60">Target Group:</span>
                    <span className="font-medium text-on-surface">{program.target}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-on-surface/60">Duration:</span>
                    <span className="font-medium text-on-surface">{program.duration}</span>
                  </div>
                </div>

                {/* Key Outcomes */}
                <div className="relative z-10 mb-6">
                  <h4 className="text-sm font-semibold text-on-surface mb-3">Key Outcomes:</h4>
                  <div className="space-y-2">
                    {program.outcomes.map((outcome, outcomeIndex) => (
                      <div key={outcomeIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-primary" />
                        <span className="text-xs text-on-surface/80">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div className="relative z-10 mb-6">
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
                <div className="relative z-10">
                  <button className={`w-full py-3 px-6 bg-gradient-to-r ${program.color} text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2`}>
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Program Journey Visual */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface mb-8">
            Your <span className="text-primary">Transformation Journey</span>
          </h3>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Journey Path */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-green-500 to-purple-500 transform -translate-y-1/2"></div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {programs.map((program, index) => (
                <Motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeInUp}
                  className="text-center"
                >
                  <div className={`inline-flex p-6 rounded-3xl bg-gradient-to-r ${program.color} mb-4 shadow-xl`}>
                    <program.icon className="w-12 h-12 text-white" />
                  </div>
                  <h4 className="text-lg font-heading text-on-surface mb-2">{program.name}</h4>
                  <p className="text-sm text-on-surface/70 mb-4">{program.subtitle}</p>
                  <div className="text-xs text-on-surface/60">
                    Step {index + 1} of 3
                  </div>
                </Motion.div>
              ))}
            </div>
          </div>
        </Motion.div>

        {/* Bottom CTA */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-12">
            <div className="inline-flex items-center space-x-2 mb-6">
              <Star className="w-6 h-6 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Ready to Transform?</span>
              <Star className="w-6 h-6 text-primary" />
            </div>
            
            <h3 className="text-h3-responsive font-heading text-on-surface mb-6">
              Begin Your <span className="text-primary">Journey Today</span>
            </h3>
            
            <p className="text-p-responsive text-on-surface/70 mb-8 max-w-3xl mx-auto">
              Join thousands of individuals who have transformed their lives through our 
              value-based training programs. Your journey of self-discovery starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary-gradient px-10 py-5 rounded-2xl font-heading font-bold text-surface hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-2">
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="px-10 py-5 border-2 border-primary text-primary font-heading font-bold rounded-2xl hover:bg-primary hover:text-surface transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                <span>Download Brochure</span>
                <Award className="w-5 h-5" />
              </button>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
