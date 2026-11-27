import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  UtensilsCrossed, Pizza, Sandwich, Soup, CupSoda, IceCream, Drumstick,
  Plus, Flame, Leaf, Star,
} from 'lucide-react';
import { CATEGORIES, MENU, type MenuItem } from '@/data/menu';
import { useCart } from '@/hooks/useCart';
import { Reveal } from '@/components/Reveal';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  UtensilsCrossed, Pizza, Sandwich, Soup, CupSoda, IceCream,
  Wrap: Drumstick,
};

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const { add } = useCart();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/5 bg-charcoal-900/60 transition-all duration-300 hover:border-ember-500/30 hover:shadow-2xl hover:shadow-black/40"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/20 to-transparent" />
        {/* tags */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {item.bestseller && (
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-charcoal-950">
              <Star className="h-3 w-3 fill-charcoal-950" /> Bestseller
            </span>
          )}
          {item.spicy && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ember-500/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              <Flame className="h-3 w-3" /> Spicy
            </span>
          )}
          {item.veg && (
            <span className="inline-flex items-center gap-1 rounded-full bg-green-600/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">
              <Leaf className="h-3 w-3" /> Veg
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold leading-tight text-cream-50">
            {item.name}
          </h3>
          <span className="shrink-0 font-display text-lg font-bold text-ember-400">
            ₹{item.price}
          </span>
        </div>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-cream-200/60">
          {item.description}
        </p>
        <button
          onClick={() => add(item)}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/10 px-5 py-2.5 text-sm font-semibold text-ember-300 transition-all duration-300 hover:bg-ember-500 hover:text-white active:scale-95"
        >
          <Plus className="h-4 w-4" /> Add to Cart
        </button>
      </div>
    </motion.article>
  );
}

export function Menu() {
  const [active, setActive] = useState('all');

  const filtered = useMemo(
    () => (active === 'all' ? MENU : MENU.filter((m) => m.category === active)),
    [active],
  );

  return (
    <section id="menu" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal-950 to-charcoal-900" />
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="section-label justify-center">Our Menu</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">A feast for every craving</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-cream-200/60">
              From classic wraps to loaded plates — pick a category and build your order.
            </p>
          </Reveal>
        </div>

        {/* Category filter */}
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
            {CATEGORIES.map((c) => {
              const Icon = ICONS[c.icon] ?? UtensilsCrossed;
              const isActive = active === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-300 sm:px-5 ${
                    isActive
                      ? 'bg-gradient-to-r from-ember-500 to-ember-600 text-white shadow-lg shadow-ember-900/30'
                      : 'border border-white/10 bg-white/[0.03] text-cream-200/70 hover:border-ember-500/30 hover:text-cream-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {c.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
