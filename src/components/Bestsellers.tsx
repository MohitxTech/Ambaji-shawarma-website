import { motion } from 'motion/react';
import { Star, Plus, Flame } from 'lucide-react';
import { MENU } from '@/data/menu';
import { useCart } from '@/hooks/useCart';
import { Reveal } from '@/components/Reveal';

export function Bestsellers() {
  const { add } = useCart();
  const items = MENU.filter((m) => m.bestseller);

  return (
    <section id="bestsellers" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal-900 to-charcoal-950" />
      <div className="container-x">
        <div className="flex flex-col items-center text-center">
          <Reveal>
            <span className="section-label justify-center">
              <Star className="h-4 w-4 fill-ember-400 text-ember-400" /> Crowd Favorites
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">Our bestselling bites</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 max-w-xl text-cream-200/60">
              The dishes our customers keep coming back for. Tried, tested, and adored.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-charcoal-900/60"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/30 to-transparent" />
                  <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold-400 px-2.5 py-1 text-[10px] font-bold uppercase text-charcoal-950">
                    <Star className="h-3 w-3 fill-charcoal-950" /> #1 Pick
                  </div>
                  {item.spicy && (
                    <div className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-ember-500/90 px-2 py-1 text-[10px] font-bold text-white">
                      <Flame className="h-3 w-3" />
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-display text-base font-semibold leading-tight text-cream-50">
                    {item.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-xl font-bold text-ember-400">
                      ₹{item.price}
                    </span>
                    <button
                      onClick={() => add(item)}
                      className="grid h-9 w-9 place-items-center rounded-full bg-ember-500/10 text-ember-400 transition-all hover:bg-ember-500 hover:text-white active:scale-90"
                      aria-label={`Add ${item.name}`}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
