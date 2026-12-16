import { CalendarPlus, Download, MapPin, Share2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import {
  downloadWeddingIcs,
  getGoogleCalendarUrl,
  getWhatsAppShareUrl,
} from '../utils/weddingActions';

interface ActionsProps {
  onNotify: (message: string) => void;
}

export function Actions({ onNotify }: ActionsProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { actions, ceremony } = WEDDING_CONFIG;

  const googleCalendarUrl = getGoogleCalendarUrl();
  const whatsappUrl = getWhatsAppShareUrl();

  const handleDownloadIcs = () => {
    const ok = downloadWeddingIcs();
    if (ok) {
      onNotify('Calendar invite (.ics) downloaded for 09 Jan 2027, 8:00 AM IST.');
    } else {
      onNotify('Please use Google Calendar to save the wedding date.');
    }
  };

  return (
    <section
      id="actions"
      aria-labelledby="actions-heading"
      className="border-t border-primary-border/60 bg-primary-surface py-16 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl px-5 text-center sm:px-8"
      >
        <p className="font-serif text-base italic tracking-wide text-primary-hover">
          Stay Connected
        </p>
        <h2
          id="actions-heading"
          className="mt-2.5 font-serif font-medium text-primary"
          style={{ fontSize: 'clamp(1.85rem, 4.2vw, 2.85rem)', lineHeight: 1.15 }}
        >
          {actions.heading}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
          {actions.subheading}
        </p>

        {/* Action Controls Grid — Spacious 2-Column Rhythm with 50px+ Tap Targets */}
        <div className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-3.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleDownloadIcs}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-white whitespace-nowrap shadow-[0_8px_22px_-12px_rgba(207,54,173,0.5)] transition-colors hover:bg-primary-hover active:bg-primary-pressed active:scale-[0.99]"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Add to Calendar (.ics)</span>
          </button>

          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-primary-border bg-canvas px-4 py-3 text-sm font-medium text-primary-pressed whitespace-nowrap transition-colors hover:border-primary hover:bg-primary-light/45 active:bg-primary-light active:scale-[0.99]"
          >
            <CalendarPlus className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Google Calendar</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-primary-border bg-canvas px-4 py-3 text-sm font-medium text-primary-pressed whitespace-nowrap transition-colors hover:border-primary hover:bg-primary-light/45 active:bg-primary-light active:scale-[0.99]"
          >
            <Share2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Share on WhatsApp</span>
          </a>

          <a
            href={ceremony.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-primary-border bg-canvas px-4 py-3 text-sm font-medium text-primary-pressed whitespace-nowrap transition-colors hover:border-primary hover:bg-primary-light/45 active:bg-primary-light active:scale-[0.99]"
          >
            <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
