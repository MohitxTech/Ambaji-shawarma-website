import { motion, useScroll, useTransform } from 'motion/react';
import { Flame, Star, ChevronDown } from 'lucide-react';
import { useRef } from 'react';

const HERO_IMG =
  'https://t3.ftcdn.net/jpg/03/09/85/36/360_F_309853648_yJJrVCYncv1D4raXzSH39WUlrRMLEwv3.jpg';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yImg = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={ref} className="relative min-h-screen overflow-hidden pt-24">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-charcoal-950" />
        <motion.div style={{ y: yImg }} className="absolute inset-0">
          <img
            src={HERO_IMG}
            alt="Shawarma"
            className="h-full w-full object-cover opacity-40"
            loading="eager"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/70 to-charcoal-950/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950 via-transparent to-transparent" />
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-ember-600/20 blur-[120px]" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gold-500/10 blur-[100px]" />
      </div>

      <motion.div style={{ y: yText, opacity }} className="container-x relative flex min-h-[calc(100vh-6rem)] flex-col justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="section-label mb-6"
        >
          <Flame className="h-4 w-4" /> Authentic Middle Eastern Grill
        </motion.div>

        <h1 className="heading-xl max-w-3xl text-cream-50">
          Shawarma, <span className="shimmer-text">Grilled to Perfection</span> on the spit.
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-cream-200/70 sm:text-lg"
        >
          Slow-rotisserie meats, hand-pressed garlic toum, and warm saj bread.
          Every wrap is built fresh and bursting with bold, smoky flavor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <button onClick={scrollToMenu} className="btn-primary">
            <Flame className="h-4 w-4" /> Explore the Menu
          </button>
          <a href="#offers" className="btn-ghost" onClick={(e) => {
            e.preventDefault();
            document.querySelector('#offers')?.scrollIntoView({ behavior: 'smooth' });
          }}>
            View Today's Offers
          </a>
        </motion.div>

        {/* Rating strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" />
              ))}
            </div>
            <span className="text-sm text-cream-200/70">Loved by locals</span>
          </div>
          <div className="h-5 w-px bg-white/10" />
          <div className="text-sm text-cream-200/70">
            <span className="font-bold text-ember-400">100%</span> Halal &amp; Fresh Daily
          </div>
          <div className="h-5 w-px bg-white/10" />
          <div className="text-sm text-cream-200/70">
            <span className="font-bold text-ember-400">Slow-grilled</span> on the rotisserie
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToMenu}
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-cream-200/50 sm:flex"
        aria-label="Scroll down"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ChevronDown className="h-5 w-5" />
      </motion.button>
    </section>
  );
}
