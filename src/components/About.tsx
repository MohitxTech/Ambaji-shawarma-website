import { Reveal, useParallax } from '@/components/Reveal';
import { Leaf, Flame, Award, Clock } from 'lucide-react';

const ABOUT_IMG = 'https://img.magnific.com/free-photo/side-view-shawarma-with-fried-potatoes-board-cookware_176474-3215.jpg?semt=ais_hybrid&w=740&q=80';

const VALUES = [
  { icon: Flame, title: 'Fire-Roasted', text: 'Every shawarma slow-grilled on the vertical spit for that signature smoky char.' },
  { icon: Leaf, title: 'Fresh Daily', text: 'Vegetables, sauces and bread prepped in-house each morning. Never frozen.' },
  { icon: Award, title: 'Authentic Recipes', text: 'Time-honored Middle Eastern spice blends, passed down and perfected.' },
  { icon: Clock, title: 'Made Fast', text: 'Built to order and served quick, without ever cutting corners on quality.' },
];

export function About() {
  const { ref, offset } = useParallax(0.12);

  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Image */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-full rounded-3xl border border-ember-500/20" />
            <div
              ref={ref}
              className="relative overflow-hidden rounded-3xl"
            >
              <img
                src={ABOUT_IMG}
                alt="Shawarma being prepared"
                style={{ transform: `translateY(${offset}px) scale(1.12)` }}
                className="h-[420px] w-full object-cover sm:h-[520px]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 right-6 rounded-2xl bg-charcoal-900/90 p-5 shadow-xl backdrop-blur-md border border-white/5">
              <p className="font-display text-3xl font-bold text-ember-400">12+</p>
              <p className="text-xs uppercase tracking-wider text-cream-200/70">Shawarma Varieties</p>
            </div>
          </div>
        </Reveal>

        {/* Text */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <span className="section-label">Our Story</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">
              The art of the shawarma, <span className="text-ember-400">done right.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-cream-200/70">
              At Ambaji Shawarma, we live by a simple belief: great shawarma takes
              patience. We marinate our meats overnight in a blend of warm spices,
              stack them on the rotisserie, and let the slow heat work its magic.
              [Placeholder: Add your cafe's founding story here.]
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-base leading-relaxed text-cream-200/70">
              From our hand-pressed garlic toum to the warm saj bread, every
              element is made fresh in our kitchen. No shortcuts, no compromises.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={0.1 + i * 0.08}>
                <div className="group flex gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all duration-300 hover:border-ember-500/30 hover:bg-ember-500/5">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember-500/10 text-ember-400 transition-colors group-hover:bg-ember-500/20">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-cream-100">{v.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-cream-200/60">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
