import { motion as Motion } from 'framer-motion';
import { Star, Quote, Users, Award, Heart, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    id: 1,
    name: "Sarah Wanjiku",
    program: "Jijue Graduate",
    location: "Nairobi, Kenya",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Jijue completely transformed my life. I discovered my true purpose and gained the confidence to pursue my dreams. The self-awareness exercises were life-changing.",
    outcomes: ["Found my passion", "Started my business", "Improved relationships"]
  },
  {
    id: 2,
    name: "Michael Otieno",
    program: "Jijenge Graduate",
    location: "Kisumu, Kenya",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The financial literacy training in Jijenge was incredible. I learned how to manage my money, invest wisely, and build multiple income streams. Now I'm financially independent.",
    outcomes: ["Financial freedom", "Career advancement", "Investment portfolio"]
  },
  {
    id: 3,
    name: "Grace Muthoni",
    program: "Jiinue Graduate",
    location: "Mombasa, Kenya",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Jiinue taught me strategic leadership and how to build high-performing teams. I now lead a team of 50+ people and have grown my business by 300%.",
    outcomes: ["Team leadership", "Business growth", "Strategic thinking"]
  },
  {
    id: 4,
    name: "David Kimani",
    program: "Complete Journey",
    location: "Nakuru, Kenya",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "I completed all three programs and it was the best investment I ever made. From a confused teenager to a successful entrepreneur and mentor - the transformation is incredible.",
    outcomes: ["Complete transformation", "Successful business", "Mentoring others"]
  },
  {
    id: 5,
    name: "Mary Akinyi",
    program: "Jijue Graduate",
    location: "Eldoret, Kenya",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The identity formation sessions in Jijue helped me understand who I really am. I now have clear goals and the confidence to achieve them. Thank you Chanuka!",
    outcomes: ["Clear identity", "Confidence boost", "Achieved goals"]
  },
  {
    id: 6,
    name: "Peter Mwangi",
    program: "Jijenge Graduate",
    location: "Thika, Kenya",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "The entrepreneurship training in Jijenge was phenomenal. I started my tech company and now employ 20+ people. The business planning skills were game-changing.",
    outcomes: ["Tech startup", "Job creation", "Business success"]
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

export default function ProgramTestimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isPlaying]);

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-surface via-primary/5 to-surface overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-32 h-32 bg-primary/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-primary/10 rounded-full animate-bounce"></div>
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
            <Heart className="w-6 h-6 text-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">Success Stories</span>
            <Heart className="w-6 h-6 text-primary" />
          </div>
          
          <h2 className="text-h2-responsive font-heading text-on-surface mb-6">
            Real <span className="text-primary">Transformations</span> from Real People
          </h2>
          
          <p className="text-p-responsive text-on-surface/70 max-w-4xl mx-auto">
            Hear from individuals who have transformed their lives through our programs. 
            Their stories inspire and demonstrate the real impact of value-based training.
          </p>
        </Motion.div>

        {/* Testimonials Grid */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {testimonials.map((testimonial, index) => (
            <Motion.div
              key={testimonial.id}
              variants={fadeInUp}
              className={`group relative transition-all duration-500 ${
                index === activeTestimonial ? 'scale-105 z-10' : 'scale-100'
              }`}
            >
              <div className={`bg-surface/80 backdrop-blur-sm border-2 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                index === activeTestimonial ? 'border-primary shadow-primary/20' : 'border-surface/20 hover:border-primary/30'
              }`}>
                
                {/* Quote Icon */}
                <div className="flex justify-end mb-4">
                  <Quote className="w-8 h-8 text-primary/30" />
                </div>
                
                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>
                
                {/* Testimonial Text */}
                <p className="text-p-responsive text-on-surface/80 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                
                {/* Outcomes */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-on-surface mb-3">Key Achievements:</h4>
                  <div className="flex flex-wrap gap-2">
                    {testimonial.outcomes.map((outcome, outcomeIndex) => (
                      <span
                        key={outcomeIndex}
                        className="px-3 py-1 bg-primary/10 text-xs font-medium text-primary rounded-full border border-primary/20"
                      >
                        {outcome}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-lg font-heading text-on-surface">{testimonial.name}</h4>
                    <p className="text-sm text-primary font-medium">{testimonial.program}</p>
                    <p className="text-xs text-on-surface/60">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Testimonial Controls */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-4 mb-8">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex items-center space-x-2 px-6 py-3 bg-primary text-surface rounded-xl font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105"
            >
              <span>{isPlaying ? 'Pause' : 'Play'} Stories</span>
            </button>
            
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === activeTestimonial ? 'bg-primary scale-125' : 'bg-on-surface/30 hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </Motion.div>

        {/* Success Stats */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-12"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 mb-4">
              <Award className="w-6 h-6 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Program Impact</span>
              <Award className="w-6 h-6 text-primary" />
            </div>
            
            <h3 className="text-h3-responsive font-heading text-on-surface mb-6">
              Measurable <span className="text-primary">Results</span>
            </h3>
          </div>
          
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-sm text-on-surface/70">Success Rate</div>
            </Motion.div>
            
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2,000+</div>
              <div className="text-sm text-on-surface/70">Lives Transformed</div>
            </Motion.div>
            
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">85%</div>
              <div className="text-sm text-on-surface/70">Career Advancement</div>
            </Motion.div>
            
            <Motion.div variants={fadeInUp} className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">70%</div>
              <div className="text-sm text-on-surface/70">Started Businesses</div>
            </Motion.div>
          </Motion.div>
        </Motion.div>

        {/* CTA */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mt-16"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface mb-6">
            Ready to Write Your <span className="text-primary">Success Story?</span>
          </h3>
          
          <p className="text-p-responsive text-on-surface/70 mb-8 max-w-2xl mx-auto">
            Join thousands of individuals who have transformed their lives. 
            Your success story starts with the first step.
          </p>
          
          <button className="btn-primary-gradient px-10 py-5 rounded-2xl font-heading font-bold text-surface hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center space-x-2 mx-auto">
            <span>Start Your Journey</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </Motion.div>
      </div>
    </section>
  );
}
