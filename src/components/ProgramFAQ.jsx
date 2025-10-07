import { motion as Motion } from 'framer-motion';
import { ChevronDown, ChevronUp, HelpCircle, BookOpen, Target, Briefcase, Users, Clock, DollarSign } from 'lucide-react';
import { useState } from 'react';

const faqCategories = [
  {
    id: 'general',
    title: 'General Questions',
    icon: HelpCircle,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'jijue',
    title: 'Jijue Program',
    icon: BookOpen,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 'jijenge',
    title: 'Jijenge Program',
    icon: Target,
    color: 'from-green-500 to-green-600'
  },
  {
    id: 'jiinue',
    title: 'Jiinue Program',
    icon: Briefcase,
    color: 'from-purple-500 to-purple-600'
  }
];

const faqs = {
  general: [
    {
      question: "What is Chanuka Association?",
      answer: "Chanuka Association is a registered non-profit organization founded in 2013. The name 'CHANUKA' means 'Wake Up' and reflects our mission to empower individuals to awaken their potential and take charge of their lives through value-based training programs."
    },
    {
      question: "Who can join our programs?",
      answer: "Our programs are designed for different age groups and life stages. Jijue targets teens and young adults, Jijenge focuses on young adults, and Jiinue is for professionals and entrepreneurs. We welcome anyone committed to personal growth and transformation."
    },
    {
      question: "How long do the programs take?",
      answer: "Program durations vary: Jijue takes 3-6 months, Jijenge runs for 6-12 months, and Jiinue is a 12+ month program. The exact duration depends on individual progress and commitment level."
    },
    {
      question: "Are the programs free?",
      answer: "We offer both free and paid programs. Some programs are fully sponsored, while others have a minimal fee to cover materials and facilitation. We also provide scholarships for those who demonstrate need and commitment."
    },
    {
      question: "What makes Chanuka programs different?",
      answer: "Our programs are value-based and focus on holistic development. We combine practical skills with character development, ensuring participants not only gain knowledge but also develop the mindset and values needed for long-term success."
    }
  ],
  jijue: [
    {
      question: "What is the Jijue program about?",
      answer: "Jijue is our self-discovery program designed for teens and young adults. It focuses on helping participants understand their values, strengths, and purpose through guided exercises, workshops, and peer support groups."
    },
    {
      question: "What age group is Jijue for?",
      answer: "Jijue is primarily designed for teens (15-19) and young adults (20-25) who are in transitional stages of life, such as finishing high school, starting college, or beginning their careers."
    },
    {
      question: "What will I learn in Jijue?",
      answer: "You'll learn self-awareness, emotional intelligence, goal setting, communication skills, and leadership foundations. The program helps you discover your identity, values, and life direction."
    },
    {
      question: "How is Jijue delivered?",
      answer: "Jijue combines workshops, group sessions, one-on-one mentoring, and practical exercises. We use interactive methods including role-playing, case studies, and peer learning to ensure engagement and retention."
    }
  ],
  jijenge: [
    {
      question: "What is the Jijenge program about?",
      answer: "Jijenge is our self-reliance program for young adults. It focuses on building practical skills for independence, including financial literacy, career development, leadership, and entrepreneurship."
    },
    {
      question: "What skills will I gain in Jijenge?",
      answer: "You'll develop financial planning skills, career advancement strategies, leadership capabilities, entrepreneurial mindset, networking skills, and project management abilities."
    },
    {
      question: "Is Jijenge suitable for employed people?",
      answer: "Absolutely! Jijenge is designed for both employed and unemployed young adults. It helps employed individuals advance their careers and unemployed participants develop skills for employment or entrepreneurship."
    },
    {
      question: "What support do I get during Jijenge?",
      answer: "You'll receive mentorship, access to our network of professionals, career guidance, financial planning support, and ongoing coaching throughout the program duration."
    }
  ],
  jiinue: [
    {
      question: "What is the Jiinue program about?",
      answer: "Jiinue is our self-management program for professionals and entrepreneurs. It focuses on strategic leadership, business development, team management, and mentorship skills."
    },
    {
      question: "Who should join Jiinue?",
      answer: "Jiinue is ideal for professionals in leadership roles, entrepreneurs, business owners, managers, and anyone looking to develop advanced leadership and strategic thinking skills."
    },
    {
      question: "What makes Jiinue different from other leadership programs?",
      answer: "Jiinue combines strategic thinking with value-based leadership. We focus on developing leaders who can drive change while maintaining ethical standards and creating positive impact in their communities."
    },
    {
      question: "What outcomes can I expect from Jiinue?",
      answer: "You'll develop strategic leadership capabilities, enhance your business acumen, improve team management skills, learn mentorship techniques, and gain the confidence to drive organizational change."
    }
  ]
};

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

export default function ProgramFAQ() {
  const [activeCategory, setActiveCategory] = useState('general');
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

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
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          
          <p className="text-p-responsive text-on-surface/70 max-w-4xl mx-auto">
            Find answers to common questions about our programs. If you don't see your question here, 
            feel free to contact us directly.
          </p>
        </Motion.div>

        {/* Category Tabs */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {faqCategories.map((category) => (
            <Motion.div
              key={category.id}
              variants={fadeInUp}
            >
              <button
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-3 px-6 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 ${
                  activeCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                    : 'bg-surface/60 text-on-surface hover:bg-surface/80 border border-surface/20'
                }`}
              >
                <category.icon className="w-5 h-5" />
                <span>{category.title}</span>
              </button>
            </Motion.div>
          ))}
        </Motion.div>

        {/* FAQ Items */}
        <Motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {faqs[activeCategory].map((faq, index) => (
            <Motion.div
              key={index}
              variants={fadeInUp}
              className="mb-4"
            >
              <div className="bg-surface/80 backdrop-blur-sm border border-surface/20 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-surface/60 transition-colors duration-300"
                >
                  <h3 className="text-lg font-heading text-on-surface pr-4">
                    {faq.question}
                  </h3>
                  {openItems[index] ? (
                    <ChevronUp className="w-6 h-6 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-primary flex-shrink-0" />
                  )}
                </button>
                
                <Motion.div
                  initial={false}
                  animate={{
                    height: openItems[index] ? 'auto' : 0,
                    opacity: openItems[index] ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-8 pb-6">
                    <p className="text-p-responsive text-on-surface/80 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </Motion.div>
              </div>
            </Motion.div>
          ))}
        </Motion.div>

        {/* Contact CTA */}
        <Motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-12">
            <h3 className="text-h3-responsive font-heading text-on-surface mb-6">
              Still Have <span className="text-primary">Questions?</span>
            </h3>
            
            <p className="text-p-responsive text-on-surface/70 mb-8 max-w-2xl mx-auto">
              Our team is here to help you understand our programs better. 
              Contact us for personalized guidance and support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary-gradient px-8 py-4 rounded-xl font-heading font-semibold text-surface hover:scale-105 transition-all duration-300">
                Contact Us
              </button>
              <button className="px-8 py-4 border-2 border-primary text-primary font-heading font-semibold rounded-xl hover:bg-primary hover:text-surface transition-all duration-300">
                Schedule a Call
              </button>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
