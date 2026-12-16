import { Calendar, Clock, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { LotusDivider, MandalaCorner } from './KeralaMotifs';

export function Details() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { ceremony, optional } = WEDDING_CONFIG;

  const detailItems = [
    {
      label: 'Date',
      primary: ceremony.dateDisplay,
      secondary: ceremony.dayOfWeek,
      Icon: Calendar,
    },
    {
      label: 'Muhurtham Time',
      primary: ceremony.timeDisplay,
      secondary: 'Indian Standard Time (IST)',
      Icon: Clock,
    },
    {
      label: 'Venue',
      primary: ceremony.templeName,
      secondary: 'Kerala, India',
      Icon: MapPin,
    },
  ];

  const showReception =
    optional.reception.enabled &&
    Boolean(optional.reception.dateDisplay || optional.reception.venueName);

  return (
    <section
      id="details"
      aria-labelledby="details-heading"
      className="relative border-y border-primary-border/60 bg-primary-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-primary-border bg-canvas shadow-[0_14px_40px_-20px_rgba(207,54,173,0.18)]"
        >
          {/* Subtle top woven accent trim */}
          <div className="kasavu-border-top h-3.5 w-full" aria-hidden="true" />

          {/* Corner ornaments */}
          <MandalaCorner
            position="bottom-left"
            className="absolute bottom-2 left-2 h-20 w-20 opacity-70"
          />
          <MandalaCorner
            position="bottom-right"
            className="absolute right-2 bottom-2 h-20 w-20 opacity-70"
          />

          <div className="relative z-10 px-6 py-10 text-center sm:px-10 sm:py-14">
            <p className="font-serif text-base italic tracking-wide text-primary-hover">
              Ceremony Details
            </p>
            <h2
              id="details-heading"
              className="mt-2.5 font-serif font-semibold text-primary"
              style={{ fontSize: 'clamp(2.1rem, 5vw, 3.25rem)', lineHeight: 1.12 }}
            >
              {ceremony.name}
            </h2>
            <p className="mt-2 font-serif text-base italic text-muted sm:text-lg">
              {ceremony.subtitle}
            </p>

            <LotusDivider className="my-8" />

            {/* Three-Column Structured Ceremony Details */}
            <dl className="mx-auto grid max-w-3xl grid-cols-1 divide-y divide-primary-border/60 md:grid-cols-3 md:divide-x md:divide-y-0">
              {detailItems.map(({ label, primary, secondary, Icon }) => (
                <div
                  key={label}
                  className="flex flex-col items-center px-4 py-6 first:pt-2 last:pb-2 md:px-6 md:py-3"
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-border bg-primary-surface text-primary"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <dt className="mt-4 text-xs font-medium tracking-wide text-muted">
                    {label}
                  </dt>
                  <dd className="mt-1.5 font-serif text-2xl font-semibold text-ink">
                    {primary}
                  </dd>
                  <dd className="mt-1 text-sm text-muted">{secondary}</dd>
                </div>
              ))}
            </dl>

            {/* Optional Reception Section — hidden unless enabled in weddingConfig.ts */}
            {showReception && (
              <div className="mx-auto mt-10 max-w-2xl border-t border-primary-border/60 pt-8 text-center">
                <h3 className="font-serif text-2xl font-semibold text-primary">
                  {optional.reception.title}
                </h3>
                <p className="mt-2 text-sm text-ink sm:text-base">
                  {[optional.reception.dateDisplay, optional.reception.timeDisplay]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
                {optional.reception.venueName && (
                  <p className="mt-1 text-sm text-muted">
                    {optional.reception.venueName}
                    {optional.reception.venueAddress
                      ? `, ${optional.reception.venueAddress}`
                      : ''}
                  </p>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
