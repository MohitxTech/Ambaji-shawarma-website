import { motion } from 'motion/react';
import { Sparkles, Heart, Timer, ShieldCheck, ChefHat, Leaf } from 'lucide-react';
import { Reveal } from '@/components/Reveal';

const REASONS = [
  { icon: ChefHat, title: 'Crafted by Experts', text: 'Every wrap is built by trained hands who care about flavor and consistency.' },
  { icon: Leaf, title: 'Fresh Ingredients', text: 'Locally sourced produce, hand-prepped sauces, and bread baked in-house.' },
  { icon: ShieldCheck, title: '100% Halal', text: 'Certified halal meats, prepared with care and full transparency.' },
  { icon: Timer, title: 'Ready in Minutes', text: 'Quick service without sacrificing the slow-grilled taste you love.' },
  { icon: Heart, title: 'Generous Portions', text: 'Loaded wraps and hearty plates that always leave you satisfied.' },
  { icon: Sparkles, title: 'Spotless Kitchen', text: 'Hygiene and cleanliness at the core of everything we serve.' },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal-950 to-charcoal-900" />
      <div className="absolute right-0 top-1/4 -z-10 h-72 w-72 rounded-full bg-gold-500/10 blur-[100px]" />

      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="section-label justify-center">Why Ambaji</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">More than just a meal</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-cream-200/60">
              We obsess over the details so every bite lives up to the hype.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                className="group relative h-full overflow-hidden rounded-3xl border border-white/5 bg-white/[0.02] p-7 transition-colors duration-300 hover:border-ember-500/30"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-ember-500/5 transition-all duration-500 group-hover:bg-ember-500/10 group-hover:scale-150" />
                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-ember-500/20 to-ember-700/20 text-ember-400">
                    <r.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-cream-50">{r.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-cream-200/60">{r.text}</p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
