import { motion as Motion } from 'framer-motion';
import { ArrowRight, BookOpen, Target, Briefcase, Clock, Users, Award, CheckCircle, Star, Zap, Flag, Building, Vote } from 'lucide-react';

const journeySteps = [
  {
    step: 1,
    title: "Jijue - Self-Discovery",
    subtitle: "Foundation Phase",
    description: "Begin your journey of self-awareness and personal growth. Discover your values, strengths, and purpose.",
    icon: BookOpen,
    color: "from-blue-500 to-blue-600",
    duration: "3-6 months",
    outcomes: [
      "Enhanced self-awareness",
      "Clear personal values",
      "Improved self-confidence",
      "Better decision-making skills"
    ],
    activities: [
      "Value assessment exercises",
      "Personality profiling",
      "Goal setting workshops",
      "Peer support groups"
    ]
  },
  {
    step: 2,
    title: "Jijenge - Self-Reliance",
    subtitle: "Development Phase", 
    description: "Build practical skills for independence and career success. Learn financial literacy and leadership.",
    icon: Target,
    color: "from-green-500 to-green-600",
    duration: "6-12 months",
    outcomes: [
      "Financial independence",
      "Career advancement",
      "Leadership capabilities",
      "Entrepreneurial mindset"
    ],
    activities: [
      "Financial planning workshops",
      "Career development sessions",
      "Leadership training",
      "Business planning exercises"
    ]
  },
  {
    step: 3,
    title: "Jiinue - Self-Management",
    subtitle: "Mastery Phase",
    description: "Achieve excellence in leadership and business management. Mentor others and drive change.",
    icon: Briefcase,
    color: "from-purple-500 to-purple-600",
    duration: "12+ months",
    outcomes: [
      "Strategic leadership",
      "Business growth",
      "Team excellence",
      "Mentorship skills"
    ],
    activities: [
      "Strategic planning sessions",
      "Advanced leadership training",
      "Mentorship programs",
      "Innovation workshops"
    ]
  },
  {
    step: 4,
    title: "Mzalendo - Patriotism & Constitutional Values",
    subtitle: "Civic Engagement Phase",
    description: "Instill patriotism and uphold constitutional values. Understand your role as a responsible citizen and contribute to national development.",
    icon: Flag,
    color: "from-red-500 to-red-600",
    duration: "6-9 months",
    outcomes: [
      "Enhanced patriotism",
      "Constitutional awareness",
      "National pride",
      "Civic engagement"
    ],
    activities: [
      "Understanding Chapter Six",
      "Constitutional Rights & Duties",
      "National Values & Principles",
      "Civic Responsibility"
    ]
  },
  {
    step: 5,
    title: "SEED - Sustainable Entrepreneurship Development",
    subtitle: "Innovation & Enterprise Phase",
    description: "Cultivate sustainable and scalable entrepreneurial ventures. Develop innovative business ideas and practical skills for enterprise growth.",
    icon: Building,
    color: "from-orange-500 to-orange-600",
    duration: "9-12 months",
    outcomes: [
      "Successful business launch",
      "Financial sustainability",
      "Market penetration",
      "Scalable operations"
    ],
    activities: [
      "Business Model Development",
      "Market Research & Analysis",
      "Financial Planning & Management",
      "Marketing & Sales Strategies"
    ]
  },
  {
    step: 6,
    title: "Siasa Poa - Electoral Civic Education",
    subtitle: "Informed Decision-Making Phase",
    description: "Empower voters to make informed and objective decisions during the electoral process. Understand electoral systems and democratic principles.",
    icon: Vote,
    color: "from-indigo-500 to-indigo-600",
    duration: "3-6 months",
    outcomes: [
      "Informed voting",
      "Democratic participation",
      "Civic awareness",
      "Objective political analysis"
    ],
    activities: [
      "Electoral Process Understanding",
      "Voter Rights & Responsibilities",
      "Political Party Analysis",
      "Candidate Evaluation"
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

export default function ProgramJourney() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-primary/5 via-surface to-primary/10 overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-primary/10 rounded-full animate-bounce"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Section Header */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <Zap className="w-6 h-6 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Your Journey</span>
            <Zap className="w-6 h-6 text-primary" />
          </div>
          
          <h2 className="text-h2-responsive font-heading text-on-surface mb-6">
            The Complete <span className="text-primary">Transformation Pathway</span>
          </h2>
          
          <p className="text-p-responsive text-on-surface/70 max-w-4xl mx-auto">
            Our six programs work together to create a comprehensive transformation journey. 
            From personal development to civic engagement, each program builds upon the previous one, 
            ensuring continuous growth and development for individuals and communities.
          </p>
        </Motion.div>

        {/* Journey Grid */}
        <div className="relative">
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {journeySteps.map((step, index) => (
              <Motion.div
                key={index}
                variants={fadeInUp}
                className="group relative"
              >
                {/* Content Card */}
                <div className="w-full">
                  <Motion.div
                    className="group bg-surface/80 backdrop-blur-sm border border-surface/20 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                    whileHover={{ scale: 1.02 }}
                  >
                    {/* Step Number */}
                    <div className="flex items-center space-x-3 mb-6">
                      <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${step.color} group-hover:scale-110 transition-transform duration-300`}>
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-primary">Step {step.step} of 6</div>
                        <div className="text-xs text-on-surface/60">{step.duration}</div>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-heading text-on-surface mb-2">
                      {step.title}
                    </h3>
                    
                    <p className="text-lg font-medium text-primary mb-4">
                      {step.subtitle}
                    </p>
                    
                    <p className="text-p-responsive text-on-surface/80 mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    
                    {/* Outcomes */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-on-surface mb-3">Key Outcomes:</h4>
                      <div className="space-y-2">
                        {step.outcomes.map((outcome, outcomeIndex) => (
                          <div key={outcomeIndex} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-primary" />
                            <span className="text-sm text-on-surface/80">{outcome}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Activities */}
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-on-surface mb-3">Key Activities:</h4>
                      <div className="flex flex-wrap gap-2">
                        {step.activities.map((activity, activityIndex) => (
                          <span
                            key={activityIndex}
                            className="px-3 py-1 bg-on-surface/10 text-xs font-medium text-on-surface rounded-full border border-on-surface/20"
                          >
                            {activity}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* CTA */}
                    <button className={`w-full py-3 px-6 bg-gradient-to-r ${step.color} text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2`}>
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </Motion.div>
                </div>
              </Motion.div>
            ))}
          </Motion.div>
        </div>

        {/* Journey Summary */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mt-20"
        >
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-12">
            <div className="inline-flex items-center space-x-2 mb-6">
              <Star className="w-6 h-6 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Complete Journey</span>
              <Star className="w-6 h-6 text-primary" />
            </div>
            
            <h3 className="text-h3-responsive font-heading text-on-surface mb-6">
              From <span className="text-primary">Self-Discovery</span> to <span className="text-primary">Leadership Excellence</span>
            </h3>
            
            <p className="text-p-responsive text-on-surface/70 mb-8 max-w-3xl mx-auto">
              Our comprehensive six-program approach ensures you develop the skills, mindset, and 
              capabilities needed to become a transformative leader in your community and beyond.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">6</div>
                <div className="text-sm text-on-surface/70">Core Programs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">21+</div>
                <div className="text-sm text-on-surface/70">Months Total</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-on-surface/70">Life Transformation</div>
              </div>
            </div>
            
            <button className="btn-primary-gradient px-10 py-5 rounded-2xl font-heading font-bold text-surface hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-2 mx-auto">
              <span>Start Your Journey</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
