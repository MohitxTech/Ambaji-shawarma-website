import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '@/data/menu';
import { Reveal } from '@/components/Reveal';

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-charcoal-900" />
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="section-label justify-center">
              <Star className="h-4 w-4 fill-ember-400 text-ember-400" /> Guest Love
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">What our guests say</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-cream-200/60">
              Reviews shown below are placeholders. Replace them with real customer feedback.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className="relative flex h-full flex-col rounded-3xl border border-white/5 bg-charcoal-950/50 p-7"
              >
                <Quote className="absolute right-6 top-6 h-10 w-10 text-ember-500/15" />
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      className={`h-4 w-4 ${
                        s < r.rating ? 'fill-gold-400 text-gold-400' : 'text-white/15'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-cream-200/70">{r.text}</p>
                <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-ember-500 to-ember-700 text-sm font-bold text-white">
                    {r.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-cream-100">{r.name}</p>
                    <p className="text-xs text-cream-200/50">{r.date}</p>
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
