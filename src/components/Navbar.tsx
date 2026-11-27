import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ShoppingBag, Phone } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { CAFE_INFO } from '@/data/menu';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Offers', href: '#offers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#location' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, open: openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-charcoal-950/85 backdrop-blur-xl shadow-lg shadow-black/40'
            : 'bg-gradient-to-b from-black/60 to-transparent'
        }`}
      >
        <nav className="container-x flex items-center justify-between py-4">
          {/* Logo */}
          <button onClick={() => handleNav('#home')} className="flex items-center gap-3 group">
            <div className="relative grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-ember-500 to-ember-700 shadow-lg shadow-ember-900/40 transition-transform group-hover:scale-105">
              <span className="font-display text-lg font-bold text-white">A</span>
              <span className="absolute -inset-1 rounded-full border border-ember-400/30" />
            </div>
            <div className="text-left leading-none">
              <p className="font-display text-lg font-bold tracking-tight text-cream-100">
                Ambaji
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ember-400">
                Shawarma
              </p>
            </div>
          </button>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <button
                  onClick={() => handleNav(l.href)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium text-cream-200/80 transition-colors hover:text-cream-50"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${CAFE_INFO.phone.replace(/\s/g, '')}`}
              className="hidden sm:grid h-11 w-11 place-items-center rounded-full border border-cream-500/20 text-cream-200 transition-colors hover:border-ember-400 hover:text-ember-300"
              aria-label="Call us"
            >
              <Phone className="h-5 w-5" />
            </a>
            <button
              onClick={openCart}
              className="relative grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-ember-500 to-ember-600 text-white shadow-lg shadow-ember-900/30 transition-transform hover:scale-105 active:scale-95"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-5 w-5" />
              <AnimatePresence>
                {count > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-gold-400 px-1 text-[11px] font-bold text-charcoal-950"
                  >
                    {count}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              onClick={() => setOpen(true)}
              className="grid h-11 w-11 place-items-center rounded-full border border-cream-500/20 text-cream-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[82%] max-w-sm flex-col bg-charcoal-900 lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-white/5 px-6 py-5">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-ember-500 to-ember-700">
                    <span className="font-display text-base font-bold text-white">A</span>
                  </div>
                  <span className="font-display text-lg font-bold text-cream-100">Ambaji</span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-cream-200"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ul className="flex flex-1 flex-col gap-1 px-4 py-6">
                {NAV_LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i + 0.1 }}
                  >
                    <button
                      onClick={() => handleNav(l.href)}
                      className="flex w-full items-center rounded-2xl px-5 py-4 text-left font-display text-xl font-medium text-cream-100 transition-colors hover:bg-ember-500/10 hover:text-ember-300"
                    >
                      {l.label}
                    </button>
                  </motion.li>
                ))}
              </ul>
              <div className="border-t border-white/5 p-6">
                <a
                  href={`tel:${CAFE_INFO.phone.replace(/\s/g, '')}`}
                  className="btn-primary w-full"
                >
                  <Phone className="h-4 w-4" /> Call to Order
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
