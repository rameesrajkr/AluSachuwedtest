import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { copyToClipboard } from '../utils/weddingActions';

interface VenueProps {
  onNotify: (message: string) => void;
}

export function Venue({ onNotify }: VenueProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [imageError, setImageError] = useState(false);
  const [copied, setCopied] = useState(false);

  const { ceremony, venue, assets } = WEDDING_CONFIG;

  const handleCopyMapLink = async () => {
    const ok = await copyToClipboard(ceremony.mapUrl);
    if (ok) {
      setCopied(true);
      onNotify('Google Maps link copied to clipboard.');
      window.setTimeout(() => setCopied(false), 2400);
    } else {
      onNotify('Unable to copy automatically. Use Get Directions to open Google Maps.');
    }
  };

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="bg-canvas py-18 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-serif text-base italic tracking-wide text-primary-hover">
            Location &amp; Directions
          </p>
          <h2
            id="venue-heading"
            className="mt-2.5 font-serif font-medium text-primary"
            style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3rem)', lineHeight: 1.15 }}
          >
            {venue.heading}
          </h2>
          <p className="mt-3.5 text-[15px] leading-relaxed text-muted sm:text-base">
            {venue.description}
          </p>
        </motion.div>

        {/* Balanced 2-Column Editorial Venue & Map Grid */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:mt-12 lg:grid-cols-12 lg:gap-8">
          {/* Temple Editorial Illustration Card */}
          <motion.figure
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col overflow-hidden rounded-3xl border border-primary-border bg-primary-surface p-2.5 shadow-[0_12px_36px_-18px_rgba(207,54,173,0.18)] lg:col-span-6"
          >
            <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-[18px] bg-primary-light/30">
              {!imageError ? (
                <img
                  src={assets.templeArtwork}
                  alt="Editorial architectural illustration of Guruvayoor Temple in Kerala at morning dawn with hanging brass lamps and jasmine garlands"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[240px] flex-col items-center justify-center bg-gradient-to-b from-primary-surface to-primary-light/60 p-8 text-center">
                  <MapPin className="h-9 w-9 text-primary" strokeWidth={1.5} />
                  <p className="mt-3 font-serif text-2xl font-semibold text-primary">
                    {ceremony.templeName}
                  </p>
                  <p className="mt-1 text-sm text-muted">Kerala, India</p>
                </div>
              )}
            </div>
            <figcaption className="px-3 pb-1.5 pt-3 text-center font-serif text-sm italic text-muted">
              {ceremony.locationShort} &middot; Morning Muhurtham at {ceremony.timeDisplay}
            </figcaption>
          </motion.figure>

          {/* Interactive Map Card & Directions */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-primary-border bg-primary-surface p-5 shadow-[0_12px_36px_-18px_rgba(207,54,173,0.18)] sm:p-6 lg:col-span-6"
          >
            <div>
              <div className="flex items-start gap-3">
                <div
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary-border bg-canvas text-primary"
                  aria-hidden="true"
                >
                  <MapPin className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-primary">
                    {ceremony.templeName}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">
                    Guruvayoor, Thrissur District, Kerala, India
                  </p>
                </div>
              </div>

              {/* Embedded Map Frame */}
              <div className="mt-5 overflow-hidden rounded-2xl border border-primary-border/80 bg-canvas">
                <iframe
                  title="Map showing Guruvayoor Temple, Kerala"
                  src={ceremony.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-52 w-full border-0 sm:h-56"
                />
              </div>
            </div>

            {/* Action Row */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href={ceremony.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-primary-hover active:bg-primary-pressed active:scale-[0.99]"
              >
                <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{venue.directionsLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyMapLink}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-primary-border bg-canvas px-4 py-3 text-sm font-medium text-primary-pressed whitespace-nowrap transition-colors hover:border-primary hover:bg-primary-light/50 active:bg-primary-light active:scale-[0.99]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>Copy Map Link</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
