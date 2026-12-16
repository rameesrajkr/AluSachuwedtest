import { useEffect, useState, type CSSProperties } from 'react';
import { ChevronUp } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WEDDING_CONFIG } from '../config/weddingConfig';

interface OpeningCoverProps {
  onOpened: () => void;
  onStartOpening?: () => void;
}

interface SparkleSpec {
  top: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
}

const SPARKLES: SparkleSpec[] = [
  { top: '16%', left: '14%', size: 4, duration: '4.4s', delay: '0.3s' },
  { top: '28%', left: '84%', size: 3, duration: '5.1s', delay: '1.1s' },
  { top: '42%', left: '11%', size: 3.5, duration: '4.8s', delay: '2.0s' },
  { top: '64%', left: '87%', size: 4, duration: '5.4s', delay: '0.7s' },
  { top: '76%', left: '19%', size: 3, duration: '4.6s', delay: '1.8s' },
  { top: '83%', left: '78%', size: 4.5, duration: '5.2s', delay: '2.5s' },
];

function EnvelopePaperLayer({
  envelopeError,
  onEnvelopeError,
}: {
  envelopeError: boolean;
  onEnvelopeError: () => void;
}) {
  const { assets } = WEDDING_CONFIG;

  if (envelopeError) {
    return (
      <div className="relative h-full w-full bg-gradient-to-b from-[#668B85] via-[#5A7F79] to-[#4A6B66]">
        {/* Crisp geometric envelope fold fallback */}
        <svg
          className="h-full w-full opacity-35"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="0,0 100,0 50,50" fill="#7CA19B" />
          <polygon points="0,100 100,100 50,50" fill="#4E706A" />
          <line x1="0" y1="0" x2="50" y2="50" stroke="#223633" strokeWidth="0.4" />
          <line x1="100" y1="0" x2="50" y2="50" stroke="#223633" strokeWidth="0.4" />
          <line x1="0" y1="100" x2="50" y2="50" stroke="#223633" strokeWidth="0.35" />
          <line x1="100" y1="100" x2="50" y2="50" stroke="#223633" strokeWidth="0.35" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#4C6E69]">
      {/* Subtle full-bleed botanical wing backdrop for wide tablets & desktop monitors */}
      <img
        src={assets.coverEnvelopePaper}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 hidden h-full w-full scale-110 object-cover opacity-55 brightness-[0.82] md:block"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#1A2B29]/55 via-transparent to-[#1A2B29]/55 md:block"
        aria-hidden="true"
      />

      {/* Primary photorealistic embossed envelope — full-bleed on phones, framed flat-lay on wide screens */}
      <div className="relative h-full w-full md:w-[min(100vw,56.25dvh)] md:min-w-[440px] md:max-w-[560px] md:shadow-[0_0_70px_rgba(12,24,22,0.65)]">
        <img
          src={assets.coverEnvelopePaper}
          alt="Embossed botanical sage-teal wedding invitation envelope"
          referrerPolicy="no-referrer"
          onError={onEnvelopeError}
          className="h-full w-full object-cover object-center"
        />
        {/* Soft vignette for depth and luminous contrast */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(20,36,33,0.28)_100%)]"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function OpeningCover({ onOpened, onStartOpening }: OpeningCoverProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isOpening, setIsOpening] = useState(false);
  const [envelopeError, setEnvelopeError] = useState(false);
  const [sealError, setSealError] = useState(false);

  const { assets, cover } = WEDDING_CONFIG;

  // Lock page scrolling while the cover is displayed so mobile viewports stay perfectly framed
  useEffect(() => {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    onStartOpening?.();

    const finishDelayMs = prefersReducedMotion ? 360 : 1120;
    window.setTimeout(() => {
      onOpened();
    }, finishDelayMs);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={cover.ariaLabel}
      initial={{ opacity: 1 }}
      animate={
        isOpening && prefersReducedMotion
          ? { opacity: 0 }
          : { opacity: 1 }
      }
      transition={{ duration: 0.34, ease: 'easeOut' }}
      className="fixed inset-0 z-50 h-[100dvh] w-full overflow-hidden select-none"
    >
      {/* Initial dark serene sage-charcoal backdrop that fades out once envelope is revealed */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: isOpening ? 0 : 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 bg-[#152220]"
      />

      {/* Soft magenta radiance peeking from behind the parting doors */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpening ? [0, 0.75, 0] : 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(253,242,250,0.92)_0%,rgba(207,54,173,0.28)_45%,transparent_75%)]"
      />

      {/* Smooth ~1.5s Fade-In Container */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.035 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        transition={{
          duration: prefersReducedMotion ? 0.35 : 1.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative h-full w-full"
      >
        {/* LEFT ENVELOPE DOOR HALF */}
        <motion.div
          animate={
            isOpening && !prefersReducedMotion
              ? { x: '-102%' }
              : { x: '0%' }
          }
          transition={{
            duration: 0.95,
            delay: 0.14,
            ease: [0.65, 0, 0.25, 1],
          }}
          style={{ clipPath: 'inset(0 50% 0 0)' }}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <EnvelopePaperLayer
            envelopeError={envelopeError}
            onEnvelopeError={() => setEnvelopeError(true)}
          />
          {/* Crisp inner edge shadow revealed as doors glide apart */}
          {isOpening && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 right-1/2 w-8 bg-gradient-to-l from-[#101C1A]/50 to-transparent"
            />
          )}
        </motion.div>

        {/* RIGHT ENVELOPE DOOR HALF */}
        <motion.div
          animate={
            isOpening && !prefersReducedMotion
              ? { x: '102%' }
              : { x: '0%' }
          }
          transition={{
            duration: 0.95,
            delay: 0.14,
            ease: [0.65, 0, 0.25, 1],
          }}
          style={{ clipPath: 'inset(0 0 0 50%)' }}
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <EnvelopePaperLayer
            envelopeError={envelopeError}
            onEnvelopeError={() => setEnvelopeError(true)}
          />
          {isOpening && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-8 bg-gradient-to-r from-[#101C1A]/50 to-transparent"
            />
          )}
        </motion.div>

        {/* Subtle ambient shimmering light motes across the embossed botanical paper */}
        {!isOpening && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {SPARKLES.map((sparkle, idx) => {
              const style: CSSProperties = {
                top: sparkle.top,
                left: sparkle.left,
                width: sparkle.size,
                height: sparkle.size,
                ['--sparkle-duration' as string]: sparkle.duration,
                ['--sparkle-delay' as string]: sparkle.delay,
              };
              return (
                <span
                  key={idx}
                  style={style}
                  className="animate-cover-sparkle absolute rounded-full bg-[#FFFDF7] shadow-[0_0_10px_2px_rgba(255,248,236,0.85)]"
                />
              );
            })}
          </div>
        )}

        {/* INTERACTIVE CENTER ZONE: Pinpoint-Aligned A&R Wax Seal + Tap to Open Below */}
        <div className="pointer-events-none absolute inset-0 z-20">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            aria-label={cover.ariaLabel}
            className="group pointer-events-auto absolute top-[51%] left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-surface"
          >
            {/* Photorealistic Wax Seal */}
            <motion.div
              animate={
                isOpening
                  ? prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 1.14, y: -12 }
                  : { opacity: 1, scale: 1, y: 0 }
              }
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-28 w-28 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-[1.04] group-active:scale-95 sm:h-34 sm:w-34"
            >
              {/* Soft halo behind wax seal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full bg-primary-light/25 blur-xl transition-opacity duration-300 group-hover:opacity-100"
              />

              {!sealError ? (
                <div className="wax-seal-mask relative h-full w-full overflow-hidden rounded-full drop-shadow-[0_14px_20px_rgba(14,27,25,0.52)]">
                  <img
                    src={assets.coverWaxSeal}
                    alt={`${cover.monogram} wax seal`}
                    referrerPolicy="no-referrer"
                    onError={() => setSealError(true)}
                    className="h-full w-full scale-[1.52] object-cover object-center brightness-[0.96] contrast-[1.04]"
                  />
                </div>
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-primary-border bg-gradient-to-br from-primary via-primary-hover to-primary-pressed shadow-[0_14px_24px_rgba(14,27,25,0.55)]">
                  <span className="font-serif text-2xl font-semibold italic tracking-wide text-primary-surface">
                    {cover.monogram}
                  </span>
                </div>
              )}
            </motion.div>

            {/* Elegant "Tap to Open" Cue Nestled Directly Below Wax Seal on Lower Flap */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={
                isOpening
                  ? { opacity: 0, y: 4 }
                  : { opacity: 1, y: 0 }
              }
              transition={{
                duration: isOpening ? 0.22 : 0.85,
                delay: isOpening || prefersReducedMotion ? 0 : 0.85,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="animate-tap-cue absolute top-full left-1/2 mt-3 flex min-h-[44px] -translate-x-1/2 flex-col items-center justify-center gap-1 whitespace-nowrap px-4 text-primary-surface"
            >
              <ChevronUp
                className="h-4 w-4 text-primary-surface/85"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span className="font-sans text-xs font-medium tracking-[0.24em] text-primary-surface/95 uppercase sm:text-[13px]">
                {cover.tapLabel}
              </span>
            </motion.div>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
