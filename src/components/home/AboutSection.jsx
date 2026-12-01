import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Dumbbell, Target, Clock } from 'lucide-react';
import { aboutFeatures } from '../../data/services';
import { IMAGES } from '../../assets/images/images';
import { SectionTitle } from '../ui/SectionTitle';
import { Card } from '../ui/Card';
import { Reveal } from '../ui/Reveal';
import { LazyImage } from '../ui/LazyImage';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const iconMap = { Award, Dumbbell, Target, Clock };

export function AboutSection() {
  const collageRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !collageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to('.about-parallax-slow', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: collageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
      gsap.to('.about-parallax-fast', {
        y: 32,
        ease: 'none',
        scrollTrigger: {
          trigger: collageRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, collageRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section id="about-section" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:items-center">
          {/* Left Story + Feature Cards */}
          <div className="lg:col-span-6 space-y-8">
            <SectionTitle
              eyebrow="Our Philosophy"
              title="BUILT FOR THOSE WHO"
              highlight="REFUSE AVERAGE"
              subtitle="Founded by competitive strength coaches and sports scientists, IRONFORGE strips away distractions. No gimmicks—just precision iron, relentless conditioning, and a brotherhood of discipline."
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aboutFeatures.map((feat, idx) => {
                const Icon = iconMap[feat.icon] || Dumbbell;
                return (
                  <Reveal key={feat.id} delay={idx * 0.08}>
                    <Card className="p-5 h-full group hover:border-[#C6FF00]/40 transition-colors">
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A1A1E] border border-white/10 text-[#C6FF00] group-hover:bg-[#C6FF00] group-hover:text-[#0A0A0B] transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-2xl tracking-wide text-[#F5F5F5]">
                        {feat.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#9A9AA3] leading-relaxed">
                        {feat.description}
                      </p>
                    </Card>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right Parallax Image Collage */}
          <div ref={collageRef} className="lg:col-span-6 relative">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 items-center">
              <div className="about-parallax-slow space-y-4 sm:space-y-6">
                <Reveal variant="clip">
                  <LazyImage
                    src={IMAGES.about[0].url}
                    alt={IMAGES.about[0].alt}
                    wrapperClassName="rounded-2xl border border-white/10 aspect-[4/5]"
                    className="h-full w-full object-cover"
                  />
                </Reveal>
                <div className="rounded-2xl border border-white/10 bg-[#121214] p-5">
                  <p className="font-display text-3xl text-[#C6FF00]">24,000 SQ FT</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#9A9AA3] mt-1">
                    Industrial Performance Floor
                  </p>
                </div>
              </div>

              <div className="about-parallax-fast space-y-4 sm:space-y-6 pt-8">
                <Reveal variant="clip" delay={0.1}>
                  <LazyImage
                    src={IMAGES.about[1].url}
                    alt={IMAGES.about[1].alt}
                    wrapperClassName="rounded-2xl border border-white/10 aspect-[4/5]"
                    className="h-full w-full object-cover"
                  />
                </Reveal>
                <Reveal variant="clip" delay={0.15}>
                  <LazyImage
                    src={IMAGES.about[2].url}
                    alt={IMAGES.about[2].alt}
                    wrapperClassName="rounded-2xl border border-white/10 aspect-[4/3]"
                    className="h-full w-full object-cover"
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
