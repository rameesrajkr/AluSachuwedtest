import { Heart, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { LotusDivider, NilavilakkuLamp } from './KeralaMotifs';

export function Footer() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { closing, couple, ceremony, optional } = WEDDING_CONFIG;
  const hasContact = Boolean(optional.contactPhone.trim());

  return (
    <footer className="relative bg-canvas pb-24 pt-16 sm:pt-24 md:pb-0">
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-3xl px-5 text-center sm:px-8"
      >
        <NilavilakkuLamp className="mb-5 scale-90" />

        <blockquote className="mx-auto max-w-xl font-serif text-2xl italic leading-relaxed text-primary sm:text-[1.75rem]">
          &ldquo;{closing.quote}&rdquo;
        </blockquote>

        <LotusDivider className="my-7" />

        <p className="text-base font-medium leading-relaxed text-ink sm:text-lg">
          {closing.signOff}
        </p>

        <p className="mt-2.5 text-sm text-muted">
          {couple.bride} &amp; {couple.groom} &middot; {ceremony.dateDisplay} &middot;{' '}
          {ceremony.templeName}
        </p>

        {/* Optional Contact Block — renders only when configured in weddingConfig.ts */}
        {hasContact && (
          <div className="mt-6">
            <a
              href={`tel:${optional.contactPhone.replace(/[^+\d]/g, '')}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-medium text-primary-pressed underline-offset-4 transition-colors hover:text-primary-hover hover:underline"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>
                {optional.contactName ? `${optional.contactName}: ` : ''}
                {optional.contactPhone}
              </span>
            </a>
          </div>
        )}

        {/* Soft Footer Bar */}
        <div className="mt-14 border-t border-primary-border/60 py-7">
          <p className="inline-flex items-center justify-center gap-1.5 text-xs tracking-wide text-muted">
            <span>{closing.footerNote}</span>
            <Heart
              className="h-3.5 w-3.5 fill-primary text-primary"
              aria-hidden="true"
            />
          </p>
        </div>
      </motion.div>

      {/* Bottom woven magenta accent stripe trim */}
      <div className="kasavu-border-bottom hidden h-4 w-full md:block" aria-hidden="true" />
    </footer>
  );
}
