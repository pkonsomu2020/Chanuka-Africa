import { motion as Motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, MessageCircle, Users, Heart, Share2, Bell } from 'lucide-react';

const socialPlatforms = [
  {
    name: 'Facebook',
    icon: Facebook,
    handle: '@chanukaafrica',
    followers: '2.5K',
    color: 'from-blue-600 to-blue-700',
    bgColor: 'from-blue-50 to-blue-100',
    description: 'Community updates and events'
  },
  {
    name: 'Instagram',
    icon: Instagram,
    handle: '@chanukaafrica',
    followers: '1.8K',
    color: 'from-pink-500 to-pink-600',
    bgColor: 'from-pink-50 to-pink-100',
    description: 'Visual stories and impact'
  },
  {
    name: 'Twitter',
    icon: Twitter,
    handle: '@chanukaafrica',
    followers: '1.2K',
    color: 'from-sky-500 to-sky-600',
    bgColor: 'from-sky-50 to-sky-100',
    description: 'News and insights'
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    handle: '@chanuka-association',
    followers: '950',
    color: 'from-blue-700 to-blue-800',
    bgColor: 'from-blue-50 to-blue-100',
    description: 'Professional network'
  },
  {
    name: 'YouTube',
    icon: Youtube,
    handle: 'Chanuka Africa',
    followers: '800',
    color: 'from-red-500 to-red-600',
    bgColor: 'from-red-50 to-red-100',
    description: 'Training videos and testimonials'
  }
];

const engagementStats = [
  { icon: Users, label: 'Community Members', value: '2,000+', color: 'from-blue-500 to-blue-600' },
  { icon: Heart, label: 'Social Followers', value: '7,000+', color: 'from-pink-500 to-pink-600' },
  { icon: MessageCircle, label: 'Monthly Interactions', value: '500+', color: 'from-green-500 to-green-600' },
  { icon: Share2, label: 'Content Shares', value: '1,200+', color: 'from-purple-500 to-purple-600' }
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

export default function SocialEngagement() {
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
            Join Our <span className="text-primary">Community</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-3xl mx-auto">
            Stay connected with us on social media. Follow our journey, share our impact, 
            and be part of the conversation that's transforming communities.
          </p>
        </Motion.div>

        {/* Social Platforms Grid */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {socialPlatforms.map((platform, index) => (
            <Motion.div
              key={index}
              variants={fadeInUp}
              className="group"
            >
              <div className={`relative bg-gradient-to-br ${platform.bgColor} border border-surface/20 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden`}>
                
                {/* Background Pattern */}
                <div className={`absolute inset-0 bg-gradient-to-br ${platform.color} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`inline-flex p-3 rounded-2xl bg-gradient-to-r ${platform.color} group-hover:scale-110 transition-transform duration-300`}>
                      <platform.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-on-surface">{platform.followers}</div>
                      <div className="text-xs text-on-surface/60">Followers</div>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-heading text-on-surface mb-2">
                    {platform.name}
                  </h3>
                  
                  <p className="text-sm text-on-surface/70 mb-3">
                    {platform.handle}
                  </p>
                  
                  <p className="text-xs text-on-surface/60 mb-4">
                    {platform.description}
                  </p>
                  
                  <button className={`w-full py-3 px-4 bg-gradient-to-r ${platform.color} text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:scale-105`}>
                    Follow Us
                  </button>
                </div>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Engagement Stats */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mb-16"
        >
          <h3 className="text-h3-responsive font-heading text-on-surface text-center mb-12">
            Our <span className="text-primary">Digital Impact</span>
          </h3>
          
          <Motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {engagementStats.map((stat, index) => (
              <Motion.div
                key={index}
                variants={fadeInUp}
                className="text-center group"
              >
                <div className="bg-surface/60 backdrop-blur-sm border border-surface/20 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${stat.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-on-surface mb-2">{stat.value}</div>
                  <div className="text-sm font-medium text-on-surface/70">{stat.label}</div>
                </div>
              </Motion.div>
            ))}
          </Motion.div>
        </Motion.div>

        {/* Newsletter Signup */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 border border-primary/20 rounded-3xl p-12"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 mb-4">
              <Bell className="w-6 h-6 text-primary" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Stay Updated</span>
              <Bell className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-h3-responsive font-heading text-on-surface mb-4">
              Subscribe to Our <span className="text-primary">Newsletter</span>
            </h3>
            <p className="text-p-responsive text-on-surface/70 max-w-2xl mx-auto mb-8">
              Get the latest updates on our programs, success stories, and upcoming events. 
              Join thousands of subscribers who stay informed about our impact.
            </p>
          </div>
          
          <div className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-surface/60 border border-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
              />
              <button className="btn-primary-gradient px-8 py-4 rounded-xl font-heading font-semibold text-surface hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2">
                <Bell className="w-5 h-5" />
                <span>Subscribe</span>
              </button>
            </div>
            <p className="text-xs text-on-surface/60 text-center mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
