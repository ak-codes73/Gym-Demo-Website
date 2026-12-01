import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Zap } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { IMAGES } from '../../assets/images/images';
import { Button } from '../ui/Button';
import { Counter } from '../ui/Counter';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function HeroSection() {
  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  const headlineWords = siteConfig.tagline.split(' ');

  const scrollToAbout = () => {
    const el = document.getElementById('about-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden pt-24"
    >
      {/* Parallax Background */}
      <motion.div
        style={{ y: prefersReduced ? 0 : bgY }}
        className="absolute inset-0 z-0"
      >
        <img
          src={IMAGES.hero.url}
          alt={IMAGES.hero.alt}
          className="h-[115%] w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/70 via-[#0A0A0B]/55 to-[#0A0A0B]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-transparent to-[#0A0A0B]/75" />
      </motion.div>

      {/* Floating Gradient Blobs */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <motion.div
            animate={{ x: [0, 35, 0], y: [0, -25, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#C6FF00]/15 blur-[130px]"
          />
          <motion.div
            animate={{ x: [0, -30, 0], y: [0, 30, 0], scale: [1, 1.12, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#FF5A1F]/15 blur-[140px]"
          />
        </div>
      )}

      {/* Main Hero Content */}
      <motion.div
        style={{ y: prefersReduced ? 0 : textY }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8 py-12"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#C6FF00]/30 bg-[#C6FF00]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6FF00]"
        >
          <Zap className="h-3.5 w-3.5" />
          <span>24/7 Performance Sanctuary</span>
        </motion.div>

        {/* Split-text Letter-by-letter Reveal */}
        <h1 className="font-display text-6xl sm:text-8xl lg:text-[9.5rem] uppercase leading-[0.86] tracking-wide text-[#F5F5F5]">
          {headlineWords.map((word, wIdx) => (
            <span key={wIdx} className="inline-block mr-4 sm:mr-6 overflow-hidden">
              {word.split('').map((char, cIdx) => (
                <motion.span
                  key={`${wIdx}-${cIdx}`}
                  initial={prefersReduced ? false : { y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReduced ? 0 : 0.15 + (wIdx * 4 + cIdx) * 0.03,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${
                    wIdx >= 2 ? 'text-[#C6FF00]' : 'text-[#F5F5F5]'
                  }`}
                >
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="mt-6 max-w-2xl text-base sm:text-xl text-[#9A9AA3] leading-relaxed"
        >
          {siteConfig.description} Calibrated iron, ruthless conditioning, and elite coaching under one dark roof.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.68 }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <Button size="lg" onClick={() => navigate('/tools#admission')}>
            Join Now <ArrowUpRight className="h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" onClick={scrollToAbout}>
            Explore Facility
          </Button>
        </motion.div>

        {/* Animated Stats Row */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4"
        >
          {siteConfig.heroStats.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl sm:text-5xl text-[#F5F5F5]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#9A9AA3]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll-down Indicator + Marquee Strip */}
      <div className="relative z-10">
        <div className="flex justify-center pb-4">
          <button
            type="button"
            onClick={scrollToAbout}
            aria-label="Scroll to About section"
            className="flex flex-col items-center gap-1 text-xs uppercase tracking-[0.2em] text-[#9A9AA3] hover:text-[#C6FF00] transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <motion.span
              animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ChevronDown className="h-4 w-4 text-[#C6FF00]" />
            </motion.span>
          </button>
        </div>

        {/* Marquee Strip */}
        <div className="border-y border-white/10 bg-[#121214]/90 py-3.5 overflow-hidden">
          <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
            {[...siteConfig.marqueeItems, ...siteConfig.marqueeItems, ...siteConfig.marqueeItems].map(
              (item, index) => (
                <span key={index} className="flex items-center gap-8">
                  <span className="font-display text-2xl sm:text-3xl tracking-widest text-[#F5F5F5]">
                    {item}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#C6FF00]" />
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
