import { motion as Motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSlideshow } from '@/hooks/useSlideshow';

import hero1 from '../assets/hero1.jpg';
import hero2 from '../assets/hero2.jpg';
import hero3 from '../assets/hero3.jpg';
import hero4 from '../assets/hero4.jpg';

const defaultImages = [
  { src: hero1, alt: 'Hero outreach' },
  { src: hero2, alt: 'Youth program' },
  { src: hero3, alt: 'Teen engagement' },
  { src: hero4, alt: 'Care support' },
];

export default function Hero({ images = defaultImages, intervalMs = 4000 }) {
  const { index } = useSlideshow(images.length, intervalMs);
  return (
    <section className="relative min-h-screen w-screen overflow-hidden pt-24 font-heading">
      <div className="absolute inset-0 z-0">
        {images.map((img, i) => (
          <Motion.img
            key={img.src}
            src={img.src}
            alt={img.alt}
            initial={false}
            animate={{ opacity: i === index ? 1 : 0 }}
            transition={{ duration: 1.2 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ))}
        <div className="absolute inset-0 bg-backdrop" />
      </div>

      <div className="relative z-10 flex flex-col justify-center items-start h-full px-6 md:px-24 mt-20 text-surface">
        <Motion.h1
          as="h1"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-h1-responsive font-heading mb-4"
        >
          <span className="text-primary">Chanuka&nbsp;</span>
          <br className="hidden md:block" />
          Chukua Nafasi
        </Motion.h1>

        <Motion.p
          as="p"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="font-sans text-p-responsive max-w-xl text-on-surface/90"
        >
          Awaken your potential, everything you need is within reach. Act now and make a difference where you are.
        </Motion.p>

        <Motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-6 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#learn-more"
            className="inline-flex items-center gap-2 rounded-[8px] px-6 py-3 font-heading text-small-responsive font-semibold text-surface btn-primary-gradient group"
          >
            Learn How
            <span className="relative p-1">
              <span className="absolute inset-0 rounded-full bg-white/20 scale-0 transition-all duration-300 group-hover:scale-100" />
              <ArrowRight className="w-4 h-4 relative z-10" />
            </span>
          </a>
          
          <a
            href="/register"
            className="inline-flex items-center gap-2 rounded-[8px] px-6 py-3 font-heading text-small-responsive font-semibold text-primary bg-surface/90 backdrop-blur-sm hover:bg-surface hover:scale-105 transition-all duration-300 group"
          >
            Join Us Today
            <span className="relative p-1">
              <span className="absolute inset-0 rounded-full bg-primary/20 scale-0 transition-all duration-300 group-hover:scale-100" />
              <ArrowRight className="w-4 h-4 relative z-10" />
            </span>
          </a>
        </Motion.div>
      </div>
    </section>
  );
}
