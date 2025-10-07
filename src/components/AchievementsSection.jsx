import { motion as Motion } from 'framer-motion';
import { Award, Users, Calendar, MapPin, TrendingUp, Heart, Star, Zap, Target, Globe, ArrowRight, Play, Pause } from 'lucide-react';
import { useState, useEffect } from 'react';

const achievements = [
  {
    year: "2013",
    title: "Eastlands Youth Conference",
    description: "Over 1,000 youth attended our inaugural conference at Kenya Assemblies of God, Buruburu",
    icon: Users,
    color: "from-blue-500 to-blue-600",
    participants: "1,000+",
    impact: "Community Launch",
    category: "Conference",
    location: "Buruburu, Nairobi"
  },
  {
    year: "2014", 
    title: "Ex-Candidates Program",
    description: "3-month program with 50 participants from different high schools across Nairobi County",
    icon: Award,
    color: "from-green-500 to-green-600",
    participants: "50",
    impact: "Youth Development",
    category: "Training",
    location: "Nairobi County"
  },
  {
    year: "2015",
    title: "Towards Value-Based Enterprise",
    description: "Launched value-based curriculum targeting entrepreneurs and business leaders",
    icon: TrendingUp,
    color: "from-purple-500 to-purple-600",
    participants: "100+",
    impact: "Entrepreneurship",
    category: "Curriculum",
    location: "Nairobi"
  },
  {
    year: "2016",
    title: "Youth and Devolution Conference",
    description: "Partnership with Youth Enterprise Fund, Huduma Kenya, and AGPO for youth empowerment",
    icon: Calendar,
    color: "from-orange-500 to-orange-600",
    participants: "500+",
    impact: "Government Partnership",
    category: "Conference",
    location: "Nairobi"
  },
  {
    year: "2017",
    title: "Restore My Dignity Campaign",
    description: "Distributed reusable sanitary towels to girls and women in Kiambiu slum with counseling services",
    icon: Heart,
    color: "from-pink-500 to-pink-600",
    participants: "200+",
    impact: "Women Empowerment",
    category: "Campaign",
    location: "Kiambiu Slum"
  },
  {
    year: "2018-2019",
    title: "Moringa School Partnership",
    description: "Sponsored 50+ students in software engineering through the Access program",
    icon: Users,
    color: "from-indigo-500 to-indigo-600",
    participants: "50+",
    impact: "Tech Education",
    category: "Partnership",
    location: "Nairobi"
  },
  {
    year: "2021",
    title: "Mental Health Webinar",
    description: "Partnered with Slum Code Hub to run mental health webinar targeting 100+ adolescents and youth",
    icon: Heart,
    color: "from-teal-500 to-teal-600",
    participants: "100+",
    impact: "Mental Health",
    category: "Webinar",
    location: "Online"
  }
];

const stats = [
  { number: "2,000+", label: "Lives Transformed", icon: Users, color: "from-blue-500 to-blue-600" },
  { number: "10+", label: "Years of Impact", icon: Calendar, color: "from-green-500 to-green-600" },
  { number: "15+", label: "Major Programs", icon: Award, color: "from-purple-500 to-purple-600" },
  { number: "50+", label: "Strategic Partnerships", icon: Heart, color: "from-pink-500 to-pink-600" }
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

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
};

export default function AchievementsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % achievements.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  return (
    <section className="relative py-20 bg-gradient-to-br from-surface via-primary/5 to-surface overflow-hidden">
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-primary/5 rounded-full animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-primary/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-primary/5 rounded-full animate-bounce"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Section Header with Enhanced Design */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <Star className="w-6 h-6 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Our Impact</span>
            <Star className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-h2-responsive font-heading text-on-surface mb-6">
            A Decade of <span className="text-primary">Transformation</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-3xl mx-auto">
            Since 2013, Chanuka Association has been making a tangible difference in communities 
            across Kenya. Explore our journey of impact, growth, and transformation.
          </p>
        </Motion.div>

        {/* Enhanced Stats Section with Progress Bars */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {stats.map((stat, index) => (
            <Motion.div
              key={index}
              variants={fadeInUp}
              className="group"
            >
              <div className="relative bg-gradient-to-br from-surface/80 to-surface/60 backdrop-blur-sm border border-surface/20 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden">
                
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${stat.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <div className="text-4xl font-bold text-on-surface mb-2 group-hover:scale-105 transition-transform duration-300">
                    {stat.number}
                  </div>
                  
                  <div className="text-sm font-semibold text-on-surface/70 mb-3">
                    {stat.label}
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-on-surface/10 rounded-full h-2">
                    <Motion.div
                      className={`h-2 rounded-full bg-gradient-to-r ${stat.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      transition={{ duration: 1.5, delay: index * 0.2 }}
                    />
                  </div>
                </div>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Interactive Journey Section */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 mb-4">
            <Zap className="w-6 h-6 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Interactive Timeline</span>
            <Zap className="w-6 h-6 text-primary" />
          </div>
          <h3 className="text-h3-responsive font-heading text-on-surface mb-4">
            Our <span className="text-primary">Journey</span> Through Time
          </h3>
          <p className="text-p-responsive text-on-surface/70 max-w-2xl mx-auto mb-8">
            Click through our milestones or let the timeline play automatically to see our growth story.
          </p>
          
          {/* Timeline Controls */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-2 px-6 py-3 bg-primary text-surface rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isPlaying ? 'Pause' : 'Play'} Timeline</span>
            </button>
            
            <div className="flex space-x-2">
              {achievements.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeIndex ? 'bg-primary scale-125' : 'bg-on-surface/30 hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </Motion.div>

        {/* Enhanced Timeline with Active Focus */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Animated Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/70 to-primary/30 hidden lg:block">
            <Motion.div
              className="w-full bg-gradient-to-b from-primary to-primary/50"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              transition={{ duration: 2 }}
            />
          </div>
          
          <div className="space-y-16">
            {achievements.map((achievement, index) => (
              <Motion.div
                key={index}
                variants={index % 2 === 0 ? slideInLeft : slideInRight}
                className={`relative flex items-start lg:items-center ${
                  index === activeIndex ? 'scale-105' : 'scale-100'
                } transition-all duration-500`}
              >
                {/* Enhanced Timeline Dot */}
                <div className="hidden lg:block absolute left-6 w-6 h-6 bg-primary rounded-full border-4 border-surface z-10 shadow-lg">
                  {index === activeIndex && (
                    <Motion.div
                      className="absolute inset-0 bg-primary rounded-full"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    />
                  )}
                </div>
                
                {/* Enhanced Content Card */}
                <div className="ml-0 lg:ml-16 flex-1">
                  <Motion.div
                    className={`group relative bg-gradient-to-br from-surface/80 to-surface/60 backdrop-blur-sm border-2 rounded-3xl p-8 shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden ${
                      index === activeIndex 
                        ? 'border-primary shadow-primary/20 scale-105' 
                        : 'border-surface/20 hover:border-primary/30'
                    }`}
                    whileHover={{ scale: 1.02 }}
                  >
                    
                    {/* Animated Background Pattern */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
                    
                    {/* Floating Elements */}
                    <div className="absolute top-4 right-4 w-20 h-20 bg-primary/5 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-4 left-4 w-16 h-16 bg-primary/5 rounded-full animate-bounce"></div>
                    
                    <div className="relative z-10">
                      {/* Header with Enhanced Layout */}
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                        <div className="flex items-center space-x-6 mb-4 lg:mb-0">
                          <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${achievement.color} group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                            <achievement.icon className="w-8 h-8 text-white" />
                          </div>
                          <div>
                            <div className="text-3xl font-bold text-primary mb-1">{achievement.year}</div>
                            <div className="text-sm text-on-surface/60 font-medium">{achievement.category}</div>
                          </div>
                        </div>
                        
                        <div className="flex flex-col lg:items-end space-y-2">
                          <div className="text-2xl font-bold text-on-surface">{achievement.participants}</div>
                          <div className="text-sm text-on-surface/60">Participants</div>
                          <div className="flex items-center space-x-2 text-xs text-primary font-semibold">
                            <MapPin className="w-3 h-3" />
                            <span>{achievement.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Impact Badge */}
                      <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
                        <Target className="w-4 h-4" />
                        <span>{achievement.impact}</span>
                      </div>
                      
                      <h4 className="text-2xl font-heading text-on-surface mb-4 group-hover:text-primary transition-colors duration-300">
                        {achievement.title}
                      </h4>
                      
                      <p className="text-p-responsive text-on-surface/80 leading-relaxed mb-6">
                        {achievement.description}
                      </p>
                      
                      {/* Action Button */}
                      <button className="inline-flex items-center space-x-2 text-primary font-semibold hover:text-primary/80 transition-colors duration-300 group">
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </button>
                    </div>
                  </Motion.div>
                </div>
              </Motion.div>
            ))}
          </div>
        </Motion.div>

        {/* Enhanced Bottom CTA */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mt-20"
        >
          <div className="relative bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border-2 border-primary/20 rounded-3xl p-12 overflow-hidden">
            
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-primary/5 rounded-full animate-bounce"></div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 mb-6">
                <Globe className="w-6 h-6 text-primary" />
                <span className="text-sm font-semibold text-primary uppercase tracking-wider">Join Our Mission</span>
                <Globe className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="text-h3-responsive font-heading text-on-surface mb-6">
                Be Part of Our <span className="text-primary">Success Story</span>
              </h3>
              
              <p className="text-p-responsive text-on-surface/70 mb-8 max-w-3xl mx-auto">
                Join thousands of individuals who have transformed their lives through our programs. 
                Together, we can continue to empower communities and drive positive change across Kenya.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="btn-primary-gradient px-10 py-5 rounded-2xl font-heading font-bold text-surface hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-2">
                  <span>Join Our Mission</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="px-10 py-5 border-2 border-primary text-primary font-heading font-bold rounded-2xl hover:bg-primary hover:text-surface transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                  <span>Partner With Us</span>
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
