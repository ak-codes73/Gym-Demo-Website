import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Flame } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { Button } from '../ui/Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleJoinClick = () => {
    setMenuOpen(false);
    navigate('/tools#admission');
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#0A0A0B]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-lg'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="group flex items-center gap-2.5 focus-visible:outline-none"
            aria-label={`${siteConfig.brandName} Home`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C6FF00] font-display text-xl font-bold text-[#0A0A0B] transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(198,255,0,0.45)]">
              {siteConfig.brandMark}
            </span>
            <span className="font-display text-2xl tracking-wider text-[#F5F5F5]">
              {siteConfig.shortName}
              <span className="text-[#C6FF00]">.</span>
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative text-sm font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                    isActive ? 'text-[#C6FF00]' : 'text-[#9A9AA3] hover:text-[#F5F5F5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-1.5 left-0 right-0 h-[2px] bg-[#C6FF00]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button size="sm" onClick={handleJoinClick}>
              Join Now <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="md:hidden relative z-50 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#121214] text-[#F5F5F5] hover:border-[#C6FF00] hover:text-[#C6FF00] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at 92% 5%)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at 92% 5%)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at 92% 5%)' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0B] px-6 pt-28 pb-10 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {siteConfig.navLinks.map((item, idx) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 * idx + 0.1 }}
                >
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `block font-display text-5xl uppercase tracking-wider transition-colors ${
                        isActive ? 'text-[#C6FF00]' : 'text-[#F5F5F5] hover:text-[#C6FF00]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#9A9AA3]">
                <Flame className="w-4 h-4 text-[#FF5A1F]" />
                <span>24/7 Biometric Access • Austin, TX</span>
              </div>
              <Button size="lg" className="w-full" onClick={handleJoinClick}>
                Join {siteConfig.shortName} Now <ArrowUpRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
