import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { servicesData } from '../../data/services';
import { SectionTitle } from '../ui/SectionTitle';
import { Reveal } from '../ui/Reveal';
import { LazyImage } from '../ui/LazyImage';

export function ServicesSection() {
  const [activeId, setActiveId] = useState(servicesData[0].id);
  const navigate = useNavigate();
  const activeService = servicesData.find((s) => s.id === activeId) || servicesData[0];

  return (
    <section className="relative py-24 sm:py-32 border-t border-white/[0.06] bg-[#0d0d0f]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionTitle
            eyebrow="Training Disciplines"
            title="PROGRAMS THAT"
            highlight="FORGE RESULTS"
            subtitle="Hover or tap any discipline to inspect the floor, intensity profile, and coaching structure."
          />
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Interactive List */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {servicesData.map((service, idx) => {
              const isActive = service.id === activeId;
              return (
                <Reveal key={service.id} delay={idx * 0.04}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(service.id)}
                    onFocus={() => setActiveId(service.id)}
                    onClick={() => navigate('/tools#admission')}
                    className={`group w-full py-5 px-3 text-left flex items-center justify-between gap-4 transition-all duration-300 cursor-pointer ${
                      isActive ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-mono text-xs transition-colors ${
                          isActive ? 'text-[#C6FF00]' : 'text-[#9A9AA3]'
                        }`}
                      >
                        {service.number}
                      </span>
                      <div>
                        <h3
                          className={`font-display text-3xl sm:text-5xl tracking-wide transition-colors ${
                            isActive
                              ? 'text-[#C6FF00]'
                              : 'text-[#F5F5F5] group-hover:text-[#C6FF00]'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#9A9AA3] mt-0.5">
                          {service.subtitle} • {service.duration} • {service.intensity}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-[#C6FF00] bg-[#C6FF00] text-[#0A0A0B] rotate-45'
                          : 'border-white/15 text-[#9A9AA3] group-hover:border-[#C6FF00] group-hover:text-[#C6FF00]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Hover Reveal Image Preview */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121214] aspect-[4/5]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  <LazyImage
                    src={activeService.image.url}
                    alt={activeService.image.alt}
                    wrapperClassName="h-full w-full"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                    <span className="inline-block rounded-full bg-[#C6FF00] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0A0A0B]">
                      {activeService.intensity}
                    </span>
                    <h4 className="font-display text-3xl text-[#F5F5F5]">
                      {activeService.title}
                    </h4>
                    <p className="text-sm text-[#9A9AA3] leading-relaxed">
                      {activeService.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
