import { motion as Motion } from 'framer-motion';
import { Target, Eye, Heart, Users, Lightbulb } from 'lucide-react';

const missionData = {
  vision: {
    title: "Our Vision",
    content: "To have an empowered, proactive, and innovative society.",
    icon: Eye,
    color: "from-blue-500 to-blue-600"
  },
  mission: {
    title: "Our Mission", 
    content: "Equipping the individual for a purposeful life through encouraging strategic partnerships to offer practical, effective, and customized solutions.",
    icon: Target,
    color: "from-green-500 to-green-600"
  }
};

const values = [
  {
    title: "Partnership",
    description: "Building strong collaborative relationships",
    icon: Users,
    color: "from-purple-500 to-purple-600"
  },
  {
    title: "Accountability", 
    description: "Taking responsibility for our actions and commitments",
    icon: Heart,
    color: "from-red-500 to-red-600"
  },
  {
    title: "Stewardship",
    description: "Responsible management of resources and opportunities",
    icon: Lightbulb,
    color: "from-yellow-500 to-yellow-600"
  },
  {
    title: "Innovation",
    description: "Embracing new ideas and creative solutions",
    icon: Lightbulb,
    color: "from-indigo-500 to-indigo-600"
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

export default function MissionVisionSection() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-surface via-surface/95 to-primary/5">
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
            Our <span className="text-primary">Foundation</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-3xl mx-auto">
            Founded in January 2013 and officially registered in July 2014, Chanuka Association 
            is built on a strong foundation of vision, mission, and core values that guide 
            everything we do.
          </p>
        </Motion.div>

        {/* Mission & Vision Cards */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-8 mb-20"
        >
          {Object.entries(missionData).map(([key, data]) => (
            <Motion.div
              key={key}
              variants={fadeInUp}
              className="group relative bg-surface/80 backdrop-blur-sm border border-surface/20 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${data.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <data.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-h3-responsive font-heading text-on-surface mb-4">
                {data.title}
              </h3>
              
              <p className="text-p-responsive text-on-surface/80 leading-relaxed">
                {data.content}
              </p>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Values Section */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface mb-6">
            Our <span className="text-primary">Core Values</span>
          </h3>
          <p className="text-p-responsive text-on-surface/70 max-w-2xl mx-auto">
            These values form the bedrock of our organization and guide our interactions 
            with members, partners, and the community.
          </p>
        </Motion.div>

        {/* Values Grid */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {values.map((value, index) => (
            <Motion.div
              key={index}
              variants={fadeInUp}
              className="group text-center"
            >
              <div className="relative bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${value.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className="w-6 h-6 text-white" />
                </div>
                
                <h4 className="text-lg font-heading text-on-surface mb-3">
                  {value.title}
                </h4>
                
                <p className="text-sm text-on-surface/70 leading-relaxed">
                  {value.description}
                </p>
              </div>
            </Motion.div>
          ))}
        </Motion.div>
      </div>
    </section>
  );
}
