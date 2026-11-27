import { MapPin, Phone, Clock, Instagram, Navigation, ExternalLink } from 'lucide-react';
import { CAFE_INFO } from '@/data/menu';
import { Reveal } from '@/components/Reveal';

export function Location() {
  const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    CAFE_INFO.mapQuery,
  )}`;
  const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(
    CAFE_INFO.mapQuery,
  )}&output=embed`;

  return (
    <section id="location" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal-900 to-charcoal-950" />
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="section-label justify-center">
              <MapPin className="h-4 w-4" /> Find Us
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="heading-lg mt-4 text-cream-50">Come grab a wrap</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-cream-200/60">
              Dine in, take away, or order ahead. We're ready when you are.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Info card */}
          <Reveal>
            <div className="flex h-full flex-col gap-5 rounded-3xl border border-white/5 bg-charcoal-900/60 p-8">
              <div className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ember-500/10 text-ember-400">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-cream-50">Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-cream-200/70">{CAFE_INFO.address}</p>
                  <a
                    href={mapsDirections}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-ember-400 hover:text-ember-300"
                  >
                    <Navigation className="h-4 w-4" /> Get Directions
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ember-500/10 text-ember-400">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-cream-50">Phone</h3>
                  <a
                    href={`tel:${CAFE_INFO.phone.replace(/\s/g, '')}`}
                    className="mt-1 inline-block text-sm text-cream-200/70 hover:text-ember-300"
                  >
                    {CAFE_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ember-500/10 text-ember-400">
                  <Instagram className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-cream-50">Instagram</h3>
                  <a
                    href={CAFE_INFO.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm text-cream-200/70 hover:text-ember-300"
                  >
                    {CAFE_INFO.instagramHandle}
                  </a>
                </div>
              </div>

              <div className="mt-2 flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ember-500/10 text-ember-400">
                  <Clock className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-semibold text-cream-50">Opening Hours</h3>
                  <ul className="mt-2 space-y-2">
                    {CAFE_INFO.hours.map((h) => (
                      <li
                        key={h.day}
                        className="flex flex-col gap-0.5 border-b border-white/5 pb-2 text-sm last:border-0 sm:flex-row sm:justify-between"
                      >
                        <span className="text-cream-200/70">{h.day}</span>
                        <span className="font-medium text-cream-100">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.1}>
            <div className="relative h-full min-h-[400px] overflow-hidden rounded-3xl border border-white/5">
              <iframe
                title="Ambaji Shawarma location"
                src={mapsEmbed}
                className="h-full w-full grayscale-[0.3] contrast-110"
                style={{ border: 0, minHeight: 400 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-ember-500/10" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
