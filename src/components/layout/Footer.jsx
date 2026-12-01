import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Twitter, ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#0A0A0B] pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-14 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C6FF00] font-display text-xl font-bold text-[#0A0A0B]">
                {siteConfig.brandMark}
              </span>
              <span className="font-display text-2xl tracking-wider text-[#F5F5F5]">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="text-sm text-[#9A9AA3] leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: Instagram, href: siteConfig.socials.instagram, label: 'Instagram' },
                { icon: Youtube, href: siteConfig.socials.youtube, label: 'YouTube' },
                { icon: Twitter, href: siteConfig.socials.twitter, label: 'X / Twitter' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121214] text-[#9A9AA3] hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F5]">
              Navigate
            </h3>
            <ul className="space-y-2.5 text-sm text-[#9A9AA3]">
              {siteConfig.navLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="hover:text-[#C6FF00] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/tools#admission" className="hover:text-[#C6FF00] transition-colors">
                  Membership Application
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours & Location */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F5]">
              Headquarters
            </h3>
            <p className="text-sm text-[#9A9AA3] leading-relaxed">
              {siteConfig.contact.address}
            </p>
            <div className="space-y-1 text-xs text-[#9A9AA3]">
              {siteConfig.contact.hours.map((h) => (
                <p key={h.days}>
                  <span className="text-[#F5F5F5] font-medium">{h.days}:</span> {h.time}
                </p>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F5F5]">
              Weekly Training Drops
            </h3>
            <p className="text-sm text-[#9A9AA3]">
              Strength programming notes, nutrition protocols, and member events.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-lg border border-[#C6FF00]/40 bg-[#C6FF00]/10 px-3 py-2.5 text-xs text-[#C6FF00]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>You’re in. Check your inbox this Monday.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  aria-label="Newsletter email"
                  className="w-full rounded-lg border border-white/10 bg-[#121214] px-3 py-2.5 text-sm text-[#F5F5F5] placeholder:text-[#9A9AA3]/60 focus:border-[#C6FF00] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex shrink-0 items-center justify-center rounded-lg bg-[#C6FF00] px-3.5 text-[#0A0A0B] hover:bg-[#d4ff33] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Giant Outlined Brand Text */}
        <div className="py-6 select-none overflow-hidden" aria-hidden="true">
          <p className="font-display text-[14vw] sm:text-[11vw] leading-[0.85] tracking-wider text-center text-outline">
            {siteConfig.brandName}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-xs text-[#9A9AA3]">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
          <p>Engineered for Relentless Progress.</p>
        </div>
      </div>
    </footer>
  );
}
