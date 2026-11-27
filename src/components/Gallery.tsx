import { motion } from 'motion/react';
import { Camera } from 'lucide-react';
import { GALLERY } from '@/data/menu';
import { Reveal } from '@/components/Reveal';

export function Gallery() {
  return (
    <section id="gallery" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-charcoal-950" />
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="section-label justify-center">
              <Camera className="h-4 w-4" /> The Gallery
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">A feast for the eyes</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-cream-200/60">
              Straight from our kitchen to your screen. Swipe through our tastiest moments.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid auto-rows-[180px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {GALLERY.map((src, i) => (
            <Reveal
              key={i}
              delay={i * 0.06}
              className={i === 0 || i === 3 ? 'row-span-2 sm:col-span-1' : ''}
            >
              <motion.div
                whileHover={{ scale: 0.97 }}
                className={`group relative h-full w-full overflow-hidden rounded-2xl border border-white/5 ${
                  i === 0 || i === 3 ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium text-cream-100 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Camera className="h-3.5 w-3.5" /> Ambaji Shawarma
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
