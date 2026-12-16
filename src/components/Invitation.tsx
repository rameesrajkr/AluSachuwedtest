import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { LotusDivider, NilavilakkuLamp } from './KeralaMotifs';

export function Invitation() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [imageError, setImageError] = useState(false);

  const { invitation, assets, optional, couple } = WEDDING_CONFIG;
  const hasParentsInfo = Boolean(
    optional.brideParents.trim() || optional.groomParents.trim()
  );

  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="bg-canvas py-18 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Invitation Copy */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center text-center lg:col-span-7 lg:text-left"
          >
            <p className="font-serif text-base italic tracking-wide text-primary-hover">
              An Invitation to Bless
            </p>
            <h2
              id="invitation-heading"
              className="mt-3 font-serif font-medium text-primary"
              style={{ fontSize: 'clamp(1.9rem, 4.4vw, 3rem)', lineHeight: 1.15 }}
            >
              {invitation.heading}
            </h2>

            <div className="my-6 flex justify-center lg:justify-start">
              <LotusDivider />
            </div>

            <div className="mx-auto max-w-[60ch] space-y-5 text-[15.5px] leading-[1.8] text-ink/90 sm:text-base lg:mx-0">
              {invitation.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Optional Family Lineage Block — renders only when configured */}
            {hasParentsInfo && (
              <div className="mt-8 border-t border-primary-border/60 pt-6 text-sm leading-relaxed text-muted">
                {optional.brideParents && (
                  <p>
                    <span className="font-medium text-ink">{couple.bride}</span>{' '}
                    &middot; {optional.brideParents}
                  </p>
                )}
                {optional.groomParents && (
                  <p className="mt-1.5">
                    <span className="font-medium text-ink">{couple.groom}</span>{' '}
                    &middot; {optional.groomParents}
                  </p>
                )}
              </div>
            )}
          </motion.div>

          {/* Editorial Kerala Brass Nilavilakku Still Life */}
          <motion.figure
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 22 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto flex w-full max-w-sm flex-col lg:col-span-5 lg:max-w-none"
          >
            <div className="relative flex-1 overflow-hidden rounded-3xl border border-primary-border bg-primary-surface p-2.5 shadow-[0_12px_36px_-18px_rgba(207,54,173,0.2)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[18px] bg-primary-light/30 lg:h-full lg:aspect-auto">
                {!imageError ? (
                  <img
                    src={assets.nilavilakkuArtwork}
                    alt="Traditional Kerala brass nilavilakku oil lamp lit with jasmine garland, lotus petals, and kasavu cloth"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-b from-primary-surface to-primary-light/60 p-8 text-center">
                    <NilavilakkuLamp />
                    <p className="mt-4 font-serif text-lg italic text-primary">
                      Light, Grace &amp; Sacred Beginnings
                    </p>
                  </div>
                )}
              </div>
            </div>
            <figcaption className="mt-3 text-center font-serif text-xs italic text-muted">
              The traditional brass nilavilakku &amp; fresh jasmine of a Kerala wedding morning
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
