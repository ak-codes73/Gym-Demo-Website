import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Play, ArrowUpRight, Quote, CheckCircle2 } from 'lucide-react';
import {
  ratingSummary,
  reviewCategories,
  reviewsData,
  videoTestimonials,
} from '../data/reviews';
import { journeysData } from '../data/journeys';
import { BeforeAfterSlider } from '../components/reviews/BeforeAfterSlider';
import { SectionTitle } from '../components/ui/SectionTitle';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Counter } from '../components/ui/Counter';
import { Reveal } from '../components/ui/Reveal';
import { Modal } from '../components/ui/Modal';
import { LazyImage } from '../components/ui/LazyImage';

export default function ReviewsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeVideo, setActiveVideo] = useState(null);
  const navigate = useNavigate();

  const filteredReviews =
    activeCategory === 'All'
      ? reviewsData
      : reviewsData.filter((r) => r.category === activeCategory);

  return (
    <main className="pt-28">
      {/* 1. Page Hero */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#C6FF00]/10 blur-[120px]"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#C6FF00] mb-4">
              <span className="w-6 h-[2px] bg-[#C6FF00] inline-block" />
              Verified Member Proof
            </span>
            <h1 className="font-display text-6xl sm:text-8xl uppercase leading-[0.88] text-[#F5F5F5]">
              REAL SWEAT.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6FF00] to-[#FF5A1F]">
                REAL TRANSFORMATIONS.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-[#9A9AA3]">
              No paid actors. Every rating, milestone, and before-and-after comparison comes directly from IRONFORGE members putting in the work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Rating Summary */}
      <section className="py-16 bg-[#0d0d0f] border-b border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 items-center rounded-2xl border border-white/10 bg-[#121214] p-6 sm:p-10">
            <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-8">
              <div className="font-display text-7xl sm:text-8xl text-[#C6FF00] leading-none">
                <Counter value={ratingSummary.average} decimals={1} />
              </div>
              <div className="mt-3 flex items-center justify-center md:justify-start gap-1.5">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <Star className="h-5 w-5 fill-[#C6FF00] text-[#C6FF00]" />
                  </motion.div>
                ))}
              </div>
              <p className="mt-2 text-sm text-[#9A9AA3]">
                Based on <span className="text-[#F5F5F5] font-semibold">{ratingSummary.totalReviews.toLocaleString()}</span> verified member reviews
              </p>
            </div>

            <div className="md:col-span-8 space-y-3">
              {ratingSummary.breakdown.map((row, idx) => (
                <div key={row.stars} className="flex items-center gap-4">
                  <span className="w-12 text-xs font-mono text-[#9A9AA3]">
                    {row.stars} Star
                  </span>
                  <div className="flex-1 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-[#C6FF00] to-[#FF5A1F]"
                    />
                  </div>
                  <span className="w-12 text-right text-xs font-mono text-[#F5F5F5]">
                    {row.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Filterable Testimonial Wall */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionTitle
              eyebrow="Member Wall"
              title="WORD FROM THE"
              highlight="IRON FLOOR"
            />

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter reviews by goal">
              {reviewCategories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#C6FF00] text-[#0A0A0B] shadow-[0_0_20px_rgba(198,255,0,0.35)]'
                        : 'border border-white/10 bg-[#121214] text-[#9A9AA3] hover:border-[#C6FF00]/50 hover:text-[#F5F5F5]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredReviews.map((review) => (
                <motion.div
                  key={review.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-6 h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div className="flex items-center gap-3">
                          <LazyImage
                            src={review.avatar}
                            alt={review.name}
                            wrapperClassName="h-12 w-12 rounded-full border border-white/15 shrink-0"
                            className="h-full w-full object-cover"
                          />
                          <div>
                            <h3 className="font-semibold text-[#F5F5F5] text-sm">
                              {review.name}
                            </h3>
                            <p className="text-xs text-[#C6FF00]">{review.plan}</p>
                          </div>
                        </div>
                        <span className="rounded-full bg-white/[0.05] px-2.5 py-1 text-[10px] uppercase tracking-wider text-[#9A9AA3]">
                          {review.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-[#C6FF00] text-[#C6FF00]" />
                        ))}
                      </div>

                      <p className="text-sm text-[#F5F5F5]/85 leading-relaxed">
                        &ldquo;{review.quote}&rdquo;
                      </p>
                    </div>

                    <p className="mt-5 text-[11px] uppercase tracking-wider text-[#9A9AA3]">
                      {review.date}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 4. Featured Transformation Journeys */}
      <section className="py-20 sm:py-28 bg-[#0d0d0f] border-y border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            align="center"
            eyebrow="Before & After"
            title="TRANSFORMATION"
            highlight="JOURNEYS"
            subtitle="Drag the slider on each transformation to compare Week 1 against the finished block."
            className="mb-16"
          />

          <div className="space-y-20">
            {journeysData.map((journey, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={journey.id}>
                  <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center rounded-3xl border border-white/10 bg-[#121214] p-6 sm:p-10">
                    <div className={`lg:col-span-5 ${reversed ? 'lg:order-2' : ''}`}>
                      <BeforeAfterSlider
                        beforeSrc={journey.beforeImage}
                        afterSrc={journey.afterImage}
                        name={journey.name}
                      />
                    </div>

                    <div className={`lg:col-span-7 space-y-6 ${reversed ? 'lg:order-1' : ''}`}>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#C6FF00] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0A0A0B]">
                          {journey.duration}
                        </span>
                        <span className="rounded-full border border-[#FF5A1F]/40 bg-[#FF5A1F]/10 px-3 py-1 text-xs font-semibold text-[#FF5A1F]">
                          {journey.statHighlight}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-display text-4xl sm:text-5xl text-[#F5F5F5]">
                          {journey.name}, {journey.age}
                        </h3>
                        <p className="text-sm text-[#9A9AA3] uppercase tracking-wider mt-1">
                          {journey.program}
                        </p>
                      </div>

                      <blockquote className="relative rounded-xl border border-white/10 bg-[#1A1A1E]/60 p-4 text-sm text-[#F5F5F5]/90 italic leading-relaxed">
                        <Quote className="h-4 w-4 text-[#C6FF00] mb-2" />
                        &ldquo;{journey.quote}&rdquo;
                      </blockquote>

                      {/* Milestones */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {journey.milestones.map((m) => (
                          <div
                            key={m.time}
                            className="rounded-xl border border-white/[0.07] bg-[#0A0A0B]/70 p-3.5"
                          >
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C6FF00]">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {m.time}
                            </div>
                            <p className="mt-1 text-xs text-[#9A9AA3] leading-relaxed">
                              {m.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Video-Style Testimonials */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Member Spotlights"
            title="STORIES ON"
            highlight="CAMERA"
            subtitle="Watch how members rebuilt strength, confidence, and discipline inside our walls."
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {videoTestimonials.map((vid, idx) => (
              <Reveal key={vid.id} delay={idx * 0.08}>
                <button
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#121214] text-left cursor-pointer"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <LazyImage
                      src={vid.thumbnail.url}
                      alt={vid.thumbnail.alt}
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C6FF00] text-[#0A0A0B] shadow-[0_0_28px_rgba(198,255,0,0.5)] transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-6 w-6 fill-current ml-0.5" />
                      </span>
                    </div>
                    <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-0.5 text-[11px] font-mono text-[#F5F5F5]">
                      {vid.duration}
                    </span>
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C6FF00]">
                      {vid.tag}
                    </span>
                    <h3 className="font-display text-2xl text-[#F5F5F5] mt-1">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-[#9A9AA3] mt-1">Featuring {vid.name}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA Banner */}
      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#C6FF00]/30 bg-gradient-to-r from-[#121214] via-[#1A1A1E] to-[#121214] p-8 sm:p-14 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-96 rounded-full bg-[#C6FF00]/15 blur-[110px]"
            />
            <h2 className="relative z-10 font-display text-5xl sm:text-7xl text-[#F5F5F5]">
              YOUR STORY STARTS <span className="text-[#C6FF00]">TODAY</span>
            </h2>
            <p className="relative z-10 mx-auto mt-4 max-w-xl text-sm sm:text-base text-[#9A9AA3]">
              Calculate your exact calorie and macro targets, then lock in your membership in under three minutes.
            </p>
            <div className="relative z-10 mt-8 flex justify-center">
              <Button size="lg" onClick={() => navigate('/tools#admission')}>
                Claim Your Spot <ArrowUpRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <Modal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title}
        maxWidth="max-w-3xl"
      >
        {activeVideo && (
          <div className="p-6 sm:p-8 space-y-4">
            <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-black flex items-center justify-center">
              <img
                src={activeVideo.thumbnail.url}
                alt={activeVideo.thumbnail.alt}
                className="h-full w-full object-cover opacity-50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <span className="rounded-full bg-[#C6FF00]/20 border border-[#C6FF00] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#C6FF00] mb-3">
                  Video Story Preview ({activeVideo.duration})
                </span>
                <h3 className="font-display text-3xl sm:text-4xl text-[#F5F5F5]">
                  {activeVideo.title}
                </h3>
                <p className="text-sm text-[#9A9AA3] mt-2 max-w-md">
                  Connect your hosted MP4 or YouTube/Vimeo embed URL here for live video playback.
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
