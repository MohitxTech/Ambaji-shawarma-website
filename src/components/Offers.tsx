import { motion } from 'motion/react';
import { Tag, Check, ArrowRight } from 'lucide-react';
import { OFFERS, CAFE_INFO } from '@/data/menu';
import { useCart } from '@/hooks/useCart';
import { Reveal } from '@/components/Reveal';

export function Offers() {
  const { add } = useCart();

  const orderOffer = (offer: (typeof OFFERS)[number]) => {
    const message = `Hello Ambaji Shawarma! I'd like to order the *${offer.title}* combo (${offer.badge}) for ₹${offer.price}.\n\nIncludes:\n${offer.items.map((i) => `• ${i}`).join('\n')}`;
    const url = `https://wa.me/${CAFE_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="offers" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-charcoal-900" />
      <div className="absolute -left-32 top-1/3 -z-10 h-80 w-80 rounded-full bg-ember-600/15 blur-[120px]" />

      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="section-label justify-center">Hot Deals</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">Combo offers worth savoring</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-cream-200/60">
              Bundle up and save. Every combo is made fresh and served quick.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {OFFERS.map((offer, i) => (
            <Reveal key={offer.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 ${
                  i === 1
                    ? 'border-ember-500/40 bg-gradient-to-b from-ember-500/10 to-charcoal-900'
                    : 'border-white/5 bg-charcoal-900/60'
                }`}
              >
                {i === 1 && (
                  <div className="absolute right-0 top-0 rounded-bl-2xl bg-ember-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white">
                    Featured
                  </div>
                )}
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-ember-500/15 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-ember-400">
                  <Tag className="h-3.5 w-3.5" /> {offer.badge}
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-cream-50">{offer.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-200/60">{offer.description}</p>

                <ul className="mt-5 space-y-2.5">
                  {offer.items.map((it) => (
                    <li key={it} className="flex items-center gap-2.5 text-sm text-cream-200/80">
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-ember-500/20 text-ember-400">
                        <Check className="h-3 w-3" />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-end gap-3">
                  <span className="font-display text-4xl font-bold text-ember-400">
                    ₹{offer.price}
                  </span>
                  <span className="mb-1 text-lg text-cream-200/40 line-through">
                    ₹{offer.oldPrice}
                  </span>
                </div>

                <button
                  onClick={() => orderOffer(offer)}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-ember-500 to-ember-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:from-ember-400 hover:to-ember-500 active:scale-95"
                >
                  Order via WhatsApp <ArrowRight className="h-4 w-4" />
                </button>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
