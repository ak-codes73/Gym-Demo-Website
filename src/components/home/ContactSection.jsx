import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Instagram, Youtube, Twitter } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/Reveal';

export function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact-section" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Get In Touch"
          title="BOOK A PRIVATE"
          highlight="FLOOR TOUR"
          subtitle="Questions about coaching, corporate passes, or equipment? Drop a message and our concierge team responds within 2 hours."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#121214] p-6 sm:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-14 text-center space-y-4"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#C6FF00]/15 text-[#C6FF00]">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="font-display text-4xl text-[#F5F5F5]">MESSAGE RECEIVED</h3>
                  <p className="max-w-md text-sm text-[#9A9AA3]">
                    Thanks, <span className="text-[#F5F5F5] font-medium">{form.name}</span>. A senior coach will reach out to you shortly at{' '}
                    <span className="text-[#C6FF00]">{form.email}</span>.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', message: '' });
                    }}
                  >
                    Send Another Message
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#9A9AA3] mb-2">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Alex Mercer"
                        className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#9A9AA3]/50 focus:border-[#C6FF00] focus:outline-none"
                      />
                      {errors.name && <p className="mt-1.5 text-xs text-[#FF5A1F]">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-[#9A9AA3] mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (512) 555-0199"
                        className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#9A9AA3]/50 focus:border-[#C6FF00] focus:outline-none"
                      />
                      {errors.phone && <p className="mt-1.5 text-xs text-[#FF5A1F]">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#9A9AA3] mb-2">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="alex@domain.com"
                      className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#9A9AA3]/50 focus:border-[#C6FF00] focus:outline-none"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-[#FF5A1F]">{errors.email}</p>}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#9A9AA3] mb-2">
                      Your Goals / Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us what you're training for or when you'd like to tour..."
                      className="w-full rounded-xl border border-white/10 bg-[#1A1A1E] px-4 py-3 text-sm text-[#F5F5F5] placeholder:text-[#9A9AA3]/50 focus:border-[#C6FF00] focus:outline-none resize-none"
                    />
                    {errors.message && <p className="mt-1.5 text-xs text-[#FF5A1F]">{errors.message}</p>}
                  </div>

                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    Send Message <Send className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Info + Stylized Map Placeholder */}
          <Reveal delay={0.1} className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#121214] p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#C6FF00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
                    Location
                  </h3>
                  <p className="text-sm text-[#9A9AA3] mt-1">{siteConfig.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-[#C6FF00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
                    Hours
                  </h3>
                  <div className="mt-1 space-y-1 text-sm text-[#9A9AA3]">
                    {siteConfig.contact.hours.map((h) => (
                      <p key={h.days}>
                        <span className="text-[#F5F5F5]">{h.days}:</span> {h.time}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#C6FF00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
                    Direct Line
                  </h3>
                  <p className="text-sm text-[#9A9AA3] mt-1">{siteConfig.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-[#C6FF00] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#F5F5F5]">
                    Concierge Email
                  </h3>
                  <p className="text-sm text-[#9A9AA3] mt-1">{siteConfig.contact.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                {[
                  { icon: Instagram, href: siteConfig.socials.instagram, label: 'Instagram' },
                  { icon: Youtube, href: siteConfig.socials.youtube, label: 'YouTube' },
                  { icon: Twitter, href: siteConfig.socials.twitter, label: 'Twitter' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1A1A1E] text-[#9A9AA3] hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Embedded Map Placeholder */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#121214] h-52 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="relative z-10 flex flex-col items-center gap-2 text-center px-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C6FF00] text-[#0A0A0B] shadow-[0_0_24px_rgba(198,255,0,0.5)]">
                  <MapPin className="h-5 w-5" />
                </span>
                <p className="font-display text-xl tracking-wider text-[#F5F5F5]">
                  {siteConfig.brandName} HQ
                </p>
                <span className="text-xs text-[#9A9AA3]">
                  Austin Industrial District • Free Member Parking
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
