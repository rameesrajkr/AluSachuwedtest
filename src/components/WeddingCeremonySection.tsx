import { useEffect, useRef, useState } from 'react';
import {
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  CEREMONY_RESPONSIVE_KEYFRAMES,
  CEREMONY_SCROLL_CONFIG,
  resolveCeremonyViewportMode,
  type CeremonyViewportMode,
} from '../config/ceremonyAnimationConfig';
import {
  CeremonyBackgroundLayer,
  CeremonyDateLayer,
  CeremonyMalayalamLayer,
  CeremonyPortraitLayer,
  CeremonyVenueLayer,
} from './ceremony/CeremonyLayers';

export function WeddingCeremonySection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLElement | null>(null);
  const [viewportMode, setViewportMode] = useState<CeremonyViewportMode>(() => {
    if (typeof window === 'undefined') return 'desktop';
    return resolveCeremonyViewportMode(window.innerWidth, window.innerHeight);
  });

  // Recalculate responsive composition on resize / orientation change
  useEffect(() => {
    let resizeRaf = 0;
    const updateMode = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        setViewportMode(
          resolveCeremonyViewportMode(window.innerWidth, window.innerHeight)
        );
      });
    };

    window.addEventListener('resize', updateMode, { passive: true });
    window.addEventListener('orientationchange', updateMode, { passive: true });
    return () => {
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', updateMode);
      window.removeEventListener('orientationchange', updateMode);
    };
  }, []);

  // Independent scroll-linked timeline pinned for this section only
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(
    scrollYProgress,
    CEREMONY_SCROLL_CONFIG.scrubSpring
  );
  const staticCompletedProgress = useMotionValue(1);
  const activeProgress = prefersReducedMotion
    ? staticCompletedProgress
    : smoothProgress;

  const keyframes = CEREMONY_RESPONSIVE_KEYFRAMES[viewportMode];

  return (
    <section
      id="details"
      ref={containerRef}
      aria-label="Thalikettu Wedding Ceremony — 09 January 2027 at Guruvayur Sree Krishna Temple"
      style={
        prefersReducedMotion
          ? undefined
          : { height: CEREMONY_SCROLL_CONFIG.outerHeightCss }
      }
      className={
        prefersReducedMotion
          ? 'relative h-[100svh] w-full overflow-hidden bg-[#5BB7EB]'
          : 'relative w-full bg-[#5BB7EB]'
      }
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Layer 1 — Watercolor Landscape Background */}
        <CeremonyBackgroundLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />

        {/* Layer 2 — Bride and Groom Watercolor Portrait */}
        <CeremonyPortraitLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />

        {/* Layer 3 — Malayalam Title (താലികെട്ട്‌) */}
        <CeremonyMalayalamLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />

        {/* Layer 4 — Wedding Date (09 January 2027) */}
        <CeremonyDateLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />

        {/* Layer 5 — Wedding Venue (Guruvayur Sree Krishna Temple) */}
        <CeremonyVenueLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />
      </div>
    </section>
  );
}
