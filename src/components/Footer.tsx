import { Phone, Instagram, MapPin, Clock, Heart, ArrowUp } from 'lucide-react';
import { CAFE_INFO } from '@/data/menu';

const NAV = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Offers', href: '#offers' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#location' },
];

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const nav = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden border-t border-white/5 bg-charcoal-950">
      <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-ember-600/10 blur-[100px]" />
      <div className="container-x relative py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-ember-500 to-ember-700 shadow-lg shadow-ember-900/40">
                <span className="font-display text-lg font-bold text-white">A</span>
              </div>
              <div className="leading-none">
                <p className="font-display text-lg font-bold text-cream-100">Ambaji</p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ember-400">Shawarma</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-200/50">
              Slow-grilled, boldly flavored Middle Eastern shawarma made fresh every day.
            </p>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cream-100">Explore</h4>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((l) => (
                <li key={l.href}>
                  <button
                    onClick={() => nav(l.href)}
                    className="text-sm text-cream-200/50 transition-colors hover:text-ember-400"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cream-100">Reach Us</h4>
            <ul className="mt-4 space-y-3.5 text-sm text-cream-200/50">
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-ember-400" />
                <span>{CAFE_INFO.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-4 w-4 shrink-0 text-ember-400" />
                <a href={`tel:${CAFE_INFO.phone.replace(/\s/g, '')}`} className="hover:text-ember-400">
                  {CAFE_INFO.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <Instagram className="h-4 w-4 shrink-0 text-ember-400" />
                <a href={CAFE_INFO.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ember-400">
                  {CAFE_INFO.instagramHandle}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-cream-100">Hours</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream-200/50">
              {CAFE_INFO.hours.map((h) => (
                <li key={h.day} className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" />
                  <span>
                    <span className="block text-cream-200/70">{h.day}</span>
                    <span>{h.time}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-7 sm:flex-row">
          <p className="text-xs text-cream-200/40">
            © {new Date().getFullYear()} Ambaji Shawarma. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-xs text-cream-200/40">
            Crafted with <Heart className="h-3.5 w-3.5 fill-ember-500 text-ember-500" /> &amp; fire
          </p>
          <button
            onClick={scrollTop}
            className="inline-flex items-center gap-2 text-xs font-semibold text-cream-200/60 transition-colors hover:text-ember-400"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
