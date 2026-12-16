import { useEffect } from 'react';
import { CalendarPlus, Download, ExternalLink, Navigation, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { downloadWeddingIcs, getGoogleCalendarUrl } from '../utils/weddingActions';

interface MobileActionBarProps {
  isCalendarSheetOpen: boolean;
  onOpenCalendarSheet: () => void;
  onCloseCalendarSheet: () => void;
  onNotify: (message: string) => void;
}

export function MobileActionBar({
  isCalendarSheetOpen,
  onOpenCalendarSheet,
  onCloseCalendarSheet,
  onNotify,
}: MobileActionBarProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { ceremony } = WEDDING_CONFIG;
  const googleCalendarUrl = getGoogleCalendarUrl();

  useEffect(() => {
    if (!isCalendarSheetOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseCalendarSheet();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCalendarSheetOpen, onCloseCalendarSheet]);

  const handleDownloadIcs = () => {
    const ok = downloadWeddingIcs();
    onCloseCalendarSheet();
    if (ok) {
      onNotify('Calendar invite (.ics) downloaded for 09 Jan 2027, 8:00 AM IST.');
    } else {
      onNotify('Try Google Calendar to save the ceremony date.');
    }
  };

  return (
    <>
      {/* Mobile Sticky Bottom Action Bar — Compact <= 15% vh with safe-area padding */}
      <nav
        aria-label="Quick wedding actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-primary-border bg-canvas/95 px-4 pt-2.5 pb-safe shadow-[0_-6px_24px_-12px_rgba(144,32,120,0.16)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={ceremony.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-primary-border bg-primary-surface px-3 py-2.5 text-sm font-medium text-primary-pressed whitespace-nowrap transition-colors hover:border-primary hover:bg-primary-light/50 active:bg-primary-light active:scale-[0.98]"
          >
            <Navigation className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span>Directions</span>
          </a>

          <button
            type="button"
            onClick={onOpenCalendarSheet}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-primary px-3 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-primary-hover active:bg-primary-pressed active:scale-[0.98]"
          >
            <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Add to Calendar</span>
          </button>
        </div>
      </nav>

      {/* Mobile Calendar Options Bottom Sheet */}
      <AnimatePresence>
        {isCalendarSheetOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="calendar-sheet-title"
            className="fixed inset-0 z-50 flex items-end justify-center md:hidden"
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close calendar options"
              onClick={onCloseCalendarSheet}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
              className="fixed inset-0 bg-ink/40 backdrop-blur-[2px]"
            />

            {/* Sheet Panel */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { y: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-md rounded-t-3xl border-t border-primary-border bg-canvas px-5 pt-3 pb-safe shadow-2xl"
            >
              <div
                className="mx-auto mb-3 h-1 w-10 rounded-full bg-primary-border"
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3
                    id="calendar-sheet-title"
                    className="font-serif text-2xl font-semibold text-primary"
                  >
                    Add to Calendar
                  </h3>
                  <p className="text-xs text-muted">
                    {ceremony.fullDateDisplay} &middot; {ceremony.timeWithZone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onCloseCalendarSheet}
                  aria-label="Close"
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-muted transition-colors hover:bg-primary-surface hover:text-primary-pressed"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 space-y-3 pb-2">
                <a
                  href={googleCalendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onCloseCalendarSheet}
                  className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-4 py-3 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-primary-hover active:bg-primary-pressed active:scale-[0.99]"
                >
                  <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Open in Google Calendar</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl border border-primary-border bg-primary-surface px-4 py-3 text-sm font-medium text-primary-pressed whitespace-nowrap transition-colors hover:border-primary hover:bg-primary-light/50 active:bg-primary-light active:scale-[0.99]"
                >
                  <Download className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>Download Apple / Outlook (.ics)</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
