import { motion as Motion } from 'framer-motion';
import { Crown, DollarSign, Target, Users, Wrench, Megaphone, BookOpen, Lightbulb, User } from 'lucide-react';

const leadership = [
  {
    name: "Odhiambo Obat",
    position: "CEO/Founder",
    icon: Crown,
    color: "from-yellow-500 to-yellow-600",
    description: "Visionary leader driving Chanuka's mission of empowerment and transformation."
  },
  {
    name: "Billy Msagha",
    position: "Chief Financial Officer", 
    icon: DollarSign,
    color: "from-green-500 to-green-600",
    description: "Ensuring financial sustainability and strategic resource management."
  },
  {
    name: "Jonathan Chola",
    position: "Chief Strategic Officer",
    icon: Target,
    color: "from-blue-500 to-blue-600", 
    description: "Developing strategic partnerships and long-term organizational vision."
  },
  {
    name: "Esther Kithinji",
    position: "Chief of Staff",
    icon: Users,
    color: "from-purple-500 to-purple-600",
    description: "Coordinating operations and ensuring organizational excellence."
  }
];

const directors = [
  {
    name: "Joakim Babu",
    position: "Director of Agriculture",
    icon: Wrench,
    color: "from-green-500 to-green-600"
  },
  {
    name: "Lucy Wangeci", 
    position: "Director of Marketing",
    icon: Megaphone,
    color: "from-pink-500 to-pink-600"
  },
  {
    name: "Agnes Kithinji",
    position: "Director of Curriculum Development",
    icon: BookOpen,
    color: "from-indigo-500 to-indigo-600"
  },
  {
    name: "Gatwiri Mukoronia",
    position: "Director of Programs", 
    icon: Lightbulb,
    color: "from-orange-500 to-orange-600"
  }
];

const members = [
  { name: "Samuel Odhiambo", role: "Member" },
  { name: "George Kamau", role: "Member" }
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

export default function TeamSection() {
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
            Our <span className="text-primary">Team</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-3xl mx-auto">
            Meet the dedicated leaders and team members who drive Chanuka Association's 
            mission forward. Our diverse team brings together expertise, passion, and 
            commitment to empowering communities.
          </p>
        </Motion.div>

        {/* Leadership Team */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface text-center mb-12">
            Leadership <span className="text-primary">Team</span>
          </h3>
          
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {leadership.map((leader, index) => (
              <Motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center">
                  
                  {/* Avatar Placeholder */}
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${leader.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <leader.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h4 className="text-lg font-heading text-on-surface mb-2">
                    {leader.name}
                  </h4>
                  
                  <p className="text-sm font-semibold text-primary mb-3">
                    {leader.position}
                  </p>
                  
                  <p className="text-xs text-on-surface/70 leading-relaxed">
                    {leader.description}
                  </p>
                </div>
              </Motion.div>
            ))}
          </Motion.div>
        </Motion.div>

        {/* Directors */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface text-center mb-12">
            Our <span className="text-primary">Directors</span>
          </h3>
          
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {directors.map((director, index) => (
              <Motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center">
                  
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${director.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <director.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h4 className="text-base font-heading text-on-surface mb-2">
                    {director.name}
                  </h4>
                  
                  <p className="text-sm font-medium text-primary">
                    {director.position}
                  </p>
                </div>
              </Motion.div>
            ))}
          </Motion.div>
        </Motion.div>

        {/* Members */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface text-center mb-8">
            Team <span className="text-primary">Members</span>
          </h3>
          
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {members.map((member, index) => (
              <Motion.div
                key={index}
                variants={fadeInUp}
                className="group"
              >
                <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-xl px-6 py-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center space-x-3">
                    <div className="inline-flex p-2 rounded-lg bg-gradient-to-r from-primary to-primary/80 group-hover:scale-110 transition-transform duration-300">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <h4 className="text-sm font-heading text-on-surface">{member.name}</h4>
                      <p className="text-xs text-primary">{member.role}</p>
                    </div>
                  </div>
                </div>
              </Motion.div>
            ))}
          </Motion.div>
        </Motion.div>

        {/* Join Team CTA */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-2xl p-8">
            <h3 className="text-h3-responsive font-heading text-on-surface mb-4">
              Join Our Team
            </h3>
            <p className="text-p-responsive text-on-surface/70 mb-6 max-w-2xl mx-auto">
              Are you passionate about empowering communities and driving positive change? 
              We're always looking for dedicated individuals to join our mission.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary-gradient px-8 py-4 rounded-xl font-heading font-semibold text-surface hover:scale-105 transition-all duration-300">
                View Opportunities
              </button>
              <button className="px-8 py-4 border-2 border-primary text-primary font-heading font-semibold rounded-xl hover:bg-primary hover:text-surface transition-all duration-300">
                Volunteer With Us
              </button>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
