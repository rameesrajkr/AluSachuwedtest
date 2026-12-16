import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { getTimeRemaining, type CountdownState } from '../utils/weddingActions';
import { LotusDivider } from './KeralaMotifs';

interface TimeUnitProps {
  value: number;
  label: string;
  reducedMotion: boolean;
}

function TimeUnitCard({ value, label, reducedMotion }: TimeUnitProps) {
  const formatted = String(value).padStart(2, '0');

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-primary-border bg-canvas px-3 py-5 shadow-[0_8px_28px_-14px_rgba(207,54,173,0.18)] sm:px-5 sm:py-7">
      <div className="relative flex h-12 items-center justify-center overflow-hidden sm:h-16">
        {reducedMotion ? (
          <span
            className="font-serif font-semibold text-primary tabular-nums"
            style={{ fontSize: 'clamp(2rem, 5.5vw, 3.25rem)', lineHeight: 1 }}
          >
            {formatted}
          </span>
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={formatted}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-semibold text-primary tabular-nums"
              style={{ fontSize: 'clamp(2rem, 5.5vw, 3.25rem)', lineHeight: 1 }}
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
        )}
      </div>
      <span className="mt-2 text-xs font-medium tracking-wide text-muted sm:text-sm">
        {label}
      </span>
    </div>
  );
}

export function Countdown() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() =>
    getTimeRemaining(WEDDING_CONFIG.ceremony.startIsoIst)
  );

  useEffect(() => {
    const update = () => {
      setTimeLeft(getTimeRemaining(WEDDING_CONFIG.ceremony.startIsoIst));
    };

    update();
    const timerId = window.setInterval(update, 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const { countdown } = WEDDING_CONFIG;

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="relative border-y border-primary-border/60 bg-primary-surface py-16 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-4xl px-5 text-center sm:px-8"
      >
        <h2
          id="countdown-heading"
          className="font-serif font-medium text-primary"
          style={{ fontSize: 'clamp(1.75rem, 4.2vw, 2.75rem)', lineHeight: 1.18 }}
        >
          {timeLeft.isPassed ? countdown.celebrationMessage : countdown.heading}
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-[15px]">
          {timeLeft.isPassed ? countdown.celebrationSubtext : countdown.subheading}
        </p>

        {timeLeft.isPassed ? (
          <div
            role="status"
            aria-live="polite"
            className="mx-auto mt-8 max-w-xl rounded-2xl border border-primary-border bg-canvas px-6 py-8 shadow-[0_8px_28px_-14px_rgba(207,54,173,0.18)]"
          >
            <LotusDivider className="mb-4" />
            <p className="font-serif text-3xl font-semibold text-primary sm:text-4xl">
              {countdown.celebrationMessage}
            </p>
            <p className="mt-2 text-sm text-muted sm:text-base">
              {WEDDING_CONFIG.couple.bride} &amp; {WEDDING_CONFIG.couple.groom} &middot;{' '}
              {WEDDING_CONFIG.ceremony.locationShort}
            </p>
          </div>
        ) : (
          <div
            aria-label="Countdown to the wedding ceremony"
            className="mx-auto mt-9 grid max-w-2xl grid-cols-2 gap-3.5 sm:mt-11 sm:grid-cols-4 sm:gap-5"
          >
            <TimeUnitCard
              value={timeLeft.days}
              label="Days"
              reducedMotion={prefersReducedMotion}
            />
            <TimeUnitCard
              value={timeLeft.hours}
              label="Hours"
              reducedMotion={prefersReducedMotion}
            />
            <TimeUnitCard
              value={timeLeft.minutes}
              label="Minutes"
              reducedMotion={prefersReducedMotion}
            />
            <TimeUnitCard
              value={timeLeft.seconds}
              label="Seconds"
              reducedMotion={prefersReducedMotion}
            />
          </div>
        )}
      </motion.div>
    </section>
  );
}
