import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [['/', 'Home'], ['/contact', 'Contact']];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <motion.nav
      className={[
        'fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-[60px] py-7 transition-all duration-[400ms] max-md:px-6',
        scrolled
          ? 'bg-black/85 backdrop-blur-xl border-b border-gold/[0.12] py-[18px] max-md:py-4'
          : '',
      ].join(' ')}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to="/" className="flex items-center gap-2.5 font-serif text-xl tracking-[0.04em] text-cream">
        <span className="flex items-center justify-center w-9 h-9 border border-gold text-gold text-[1.1rem]">
          M
        </span>
        emon Perfumes
      </Link>

      <ul className="hidden md:flex list-none gap-12">
        {NAV_LINKS.map(([to, label]) => (
          <li key={to}>
            <Link
              to={to}
              className={`relative text-[0.72rem] tracking-[0.16em] uppercase font-medium pb-1 transition-colors duration-300 ${pathname === to ? 'text-gold' : 'text-muted hover:text-gold'}`}
            >
              {label}
              {pathname === to && (
                <motion.span
                  className="absolute bottom-0 left-0 right-0 h-px bg-gold"
                  layoutId="navUnderline"
                />
              )}
            </Link>
          </li>
        ))}
      </ul>

      <button
        className="flex md:hidden flex-col gap-[5px] p-1 cursor-pointer"
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Toggle menu"
      >
        {[
          menuOpen ? 'translate-y-[6px] rotate-45' : '',
          menuOpen ? 'opacity-0' : '',
          menuOpen ? '-translate-y-[6px] -rotate-45' : '',
        ].map((extra, i) => (
          <span
            key={i}
            className={`block w-6 h-px bg-cream transition-all duration-300 ${extra}`}
          />
        ))}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 bg-black flex flex-col items-center justify-center gap-12 z-[-1]"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {NAV_LINKS.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className="font-serif text-5xl text-cream tracking-[0.06em] transition-colors duration-300 hover:text-gold"
              >
                {label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
