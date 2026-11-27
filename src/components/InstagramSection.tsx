import { motion } from 'motion/react';
import { Instagram, Heart } from 'lucide-react';
import { INSTAGRAM_POSTS, CAFE_INFO } from '@/data/menu';
import { Reveal } from '@/components/Reveal';

export function InstagramSection() {
  return (
    <section id="instagram" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-charcoal-950" />
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="section-label justify-center">
              <Instagram className="h-4 w-4" /> Follow Along
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">
              <span className="shimmer-text">@ambajishawarma</span> on the gram
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-cream-200/60">
              Tag us in your shawarma moments and we might feature you.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {INSTAGRAM_POSTS.map((src, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <motion.a
                href={CAFE_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4 }}
                className="group relative block aspect-square overflow-hidden rounded-2xl border border-white/5"
              >
                <img
                  src={src}
                  alt={`Instagram post ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal-950/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Instagram className="h-7 w-7 text-cream-50" />
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 text-center">
            <a
              href={CAFE_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <Instagram className="h-4 w-4" /> Follow {CAFE_INFO.instagramHandle}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
