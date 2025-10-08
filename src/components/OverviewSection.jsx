import { motion as Motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

import overview1 from '../assets/seniors.jpg';
import overview2 from '../assets/youth.jpg';
import overview3 from '../assets/teens.jpg';
import overview4 from '../assets/kids.jpg';

const overview = [
  {
    title: 'Chanuka Kids',
    description: 'Dedicated to nurturing children through early value-based development. Laying the Foundation',
    image: overview4,
  },
  {
    title: 'Chanuka Teens',
    description: 'This unit supports teenagers as they transition through a critical stage of growth and self-discovery.',
    image: overview3,
  },
  {
    title: 'Chanuka Youth',
    description: 'Empowers young adults to embrace their potential and pursue impactful, purpose-driven lives.',
    image: overview2,
  },
  {
    title: 'Chanuka Seniors',
    description: 'This unit fosters intergenerational connections, offering seniors a renewed sense of purpose.',
    image: overview1,
  },
];

/* staggered fade‑in */
const fadeIn = {
  hidden: { opacity: 0, y: 10 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
};

export default function OverviewSection() {
  /* card shell */
  const CardShell = ({ children }) => (
    <div className="group relative bg-surface/30 border border-surface/60 shadow-2xl
                    backdrop-blur-xl rounded-[2rem] overflow-hidden
                    transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      {children}
    </div>
  );

  return (
    <section className="relative z-20 bg-gradient-to-b from-primary/15 via-surface/30 to-surface
             px-6 sm:px-8 lg:px-32 pb-28">

      {/* hairline top divider */}
      <div className="w-full h-px bg-on-surface/10 mb-16" />

      {/* section heading */}
      <div className="max-w-4xl mb-12 mx-auto text-center">
        <p className="mt-2 text-p-responsive text-on-surface/70 max-w-xl mx-auto">
          <span className="text-primary font-bold">CHANUKA </span>means "Be informed" — a call 
          to action aligned with our mission to empower individuals to awaken 
          and take charge of their lives. We equip our members through simple, 
          practical, and transformative programs, projects, and partnerships. <br></br>
          Our Focus areas are in
        </p>
      </div>

      {/* card grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {overview.map((s, i) => (
            <Motion.div
              key={i}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <CardShell>
                <div className="relative w-full aspect-[4/3] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    className="w-full h-full object-cover transition-transform
                              duration-500 group-hover:scale-105"
                  />
                  {/* soft gradient top‑down */}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />

                  {/* top-right icon */}
                  <span
                    className="absolute top-4 right-4 w-8 h-8 rounded-full shadow-md arrow-gradient
                              flex items-center justify-center transition-transform duration-300
                              group-hover:rotate-[90deg]"
                    style={{
                      transform: 'rotate(270deg)',
                    }}
                  >
                    <ArrowRight className="w-4 h-4 text-surface" />
                  </span>
                </div>

                <div className="px-6 py-6 text-center flex flex-col items-center">
                  <h3 className="text-h3-responsive font-heading text-on-surface mb-2">
                    {s.title}
                  </h3>
                  <p className="text-small-responsive text-on-surface/70">{s.description}</p>
                </div>
              </CardShell>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}