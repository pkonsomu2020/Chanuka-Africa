import { motion as Motion } from 'framer-motion';
import { useState } from 'react';
import { Send, User, Mail, MessageCircle, Phone, MapPin, CheckCircle, AlertCircle } from 'lucide-react';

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

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    department: 'general'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const departments = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'programs', label: 'Programs & Training' },
    { value: 'partnerships', label: 'Partnerships' },
    { value: 'volunteer', label: 'Volunteer Opportunities' }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        department: 'general'
      });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 2000);
  };

  return (
    <section className="relative py-20 bg-gradient-to-br from-primary/5 via-surface to-primary/10">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-16">
        
        {/* Section Header */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <h2 className="text-h2-responsive font-heading text-on-surface mb-6">
            Send us a <span className="text-primary">Message</span>
          </h2>
          <p className="text-p-responsive text-on-surface/70 max-w-2xl mx-auto">
            Have a question or want to get involved? Fill out the form below and we'll get back to you within 24 hours.
          </p>
        </Motion.div>

        {/* Contact Form */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="bg-surface/80 backdrop-blur-sm border border-surface/20 rounded-3xl p-8 lg:p-12 shadow-2xl"
        >
          {submitStatus === 'success' && (
            <div className="mb-8 p-6 bg-green-50 border border-green-200 rounded-2xl flex items-center space-x-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <h4 className="text-lg font-semibold text-green-800">Message Sent Successfully!</h4>
                <p className="text-green-700">We'll get back to you within 24 hours.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <Motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6"
            >
              <Motion.div variants={fadeInUp} className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                </div>
              </Motion.div>

              <Motion.div variants={fadeInUp} className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    placeholder="Enter your email"
                  />
                </div>
              </Motion.div>
            </Motion.div>

            {/* Contact & Subject */}
            <Motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 gap-6"
            >
              <Motion.div variants={fadeInUp} className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface">
                  Phone Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-on-surface/50" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                    placeholder="Enter your phone number"
                  />
                </div>
              </Motion.div>

              <Motion.div variants={fadeInUp} className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
                  placeholder="What's this about?"
                />
              </Motion.div>
            </Motion.div>

            {/* Department Selection */}
            <Motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="space-y-2"
            >
              <label className="block text-sm font-semibold text-on-surface">
                Department *
              </label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                className="w-full px-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300"
              >
                {departments.map((dept) => (
                  <option key={dept.value} value={dept.value}>
                    {dept.label}
                  </option>
                ))}
              </select>
            </Motion.div>

            {/* Message */}
            <Motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="space-y-2"
            >
              <label className="block text-sm font-semibold text-on-surface">
                Message *
              </label>
              <div className="relative">
                <MessageCircle className="absolute left-4 top-4 w-5 h-5 text-on-surface/50" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full pl-12 pr-4 py-4 bg-on-surface/5 border border-on-surface/20 rounded-xl text-on-surface placeholder-on-surface/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 resize-none"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>
            </Motion.div>

            {/* Submit Button */}
            <Motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="text-center"
            >
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary-gradient px-12 py-5 rounded-2xl font-heading font-bold text-surface hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-3 mx-auto disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-6 h-6 border-2 border-surface border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-6 h-6" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </Motion.div>
          </form>
        </Motion.div>
      </div>
    </section>
  );
}
