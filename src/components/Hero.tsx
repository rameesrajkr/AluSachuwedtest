import { useCallback, useEffect, useRef, useState } from 'react';
import {
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {
  HERO_RESPONSIVE_KEYFRAMES,
  HERO_SCROLL_CONFIG,
  resolveHeroViewportMode,
  type HeroViewportMode,
} from '../config/heroAnimationConfig';
import {
  HeroFloralLayer,
  HeroHandsLayer,
  HeroSkyLayer,
  HeroTapInteraction,
  HeroTypographyLayer,
} from './hero/HeroLayers';

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function Hero() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rafScrollRef = useRef<number | null>(null);
  const [viewportMode, setViewportMode] = useState<HeroViewportMode>(() => {
    if (typeof window === 'undefined') return 'desktop';
    return resolveHeroViewportMode(window.innerWidth, window.innerHeight);
  });
  const [isPastFrame1, setIsPastFrame1] = useState(prefersReducedMotion);

  // Recalculate responsive composition cleanly on viewport resize / orientation change
  useEffect(() => {
    let resizeRaf = 0;
    const updateViewportMode = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        setViewportMode(resolveHeroViewportMode(window.innerWidth, window.innerHeight));
      });
    };

    window.addEventListener('resize', updateViewportMode, { passive: true });
    window.addEventListener('orientationchange', updateViewportMode, { passive: true });
    return () => {
      cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', updateViewportMode);
      window.removeEventListener('orientationchange', updateViewportMode);
    };
  }, []);

  // Scroll-linked timeline across the 220svh pinned container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, HERO_SCROLL_CONFIG.scrubSpring);
  const staticCompletedProgress = useMotionValue(1);
  const activeProgress = prefersReducedMotion ? staticCompletedProgress : smoothProgress;

  // Track threshold only when crossing Frame 2 boundary (no per-scroll React re-renders)
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPastFrame1(true);
      return;
    }

    return scrollYProgress.on('change', (latest) => {
      const reached = latest >= HERO_SCROLL_CONFIG.frame2CompletedThreshold;
      setIsPastFrame1((prev) => (prev === reached ? prev : reached));
    });
  }, [prefersReducedMotion, scrollYProgress]);

  // Cancel programmatic Tap-to-Open scroll immediately if the user manually scrolls or touches
  const cancelSmoothScroll = useCallback(() => {
    if (rafScrollRef.current !== null) {
      cancelAnimationFrame(rafScrollRef.current);
      rafScrollRef.current = null;
    }
  }, []);

  useEffect(() => {
    const cancelOnInput = () => cancelSmoothScroll();
    window.addEventListener('wheel', cancelOnInput, { passive: true });
    window.addEventListener('touchstart', cancelOnInput, { passive: true });
    return () => {
      cancelSmoothScroll();
      window.removeEventListener('wheel', cancelOnInput);
      window.removeEventListener('touchstart', cancelOnInput);
    };
  }, [cancelSmoothScroll]);

  const animateScrollTo = useCallback(
    (targetY: number, durationMs: number) => {
      cancelSmoothScroll();
      const startY = window.scrollY;
      const delta = targetY - startY;
      if (Math.abs(delta) < 2) return;

      const startTime = performance.now();
      const step = (now: number) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / durationMs);
        const eased = easeInOutCubic(t);
        window.scrollTo({
          top: startY + delta * eased,
          behavior: 'instant' as ScrollBehavior,
        });

        if (t < 1) {
          rafScrollRef.current = requestAnimationFrame(step);
        } else {
          rafScrollRef.current = null;
        }
      };

      rafScrollRef.current = requestAnimationFrame(step);
    },
    [cancelSmoothScroll]
  );

  const handleTapToOpen = useCallback(() => {
    const scrollToNextSection = () => {
      const nextSection =
        document.getElementById('details') || document.getElementById('countdown');
      if (nextSection) {
        nextSection.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    };

    if (prefersReducedMotion) {
      scrollToNextSection();
      return;
    }

    const containerEl = containerRef.current;
    if (!containerEl) {
      scrollToNextSection();
      return;
    }

    const rect = containerEl.getBoundingClientRect();
    const containerTop = rect.top + window.scrollY;
    const scrollableDistance = Math.max(0, containerEl.offsetHeight - window.innerHeight);

    if (scrollableDistance <= 0) {
      scrollToNextSection();
      return;
    }

    const currentProgress = (window.scrollY - containerTop) / scrollableDistance;

    // If still before Frame 2, smoothly play the entire scroll-linked reveal to Frame 2
    if (currentProgress < HERO_SCROLL_CONFIG.frame2CompletedThreshold) {
      const frame2TargetY =
        containerTop + scrollableDistance * HERO_SCROLL_CONFIG.frame2SettleProgress;
      animateScrollTo(frame2TargetY, HERO_SCROLL_CONFIG.tapToOpenScrollDurationMs);
      return;
    }

    // If already at Frame 2, advance smoothly to the ceremony section below
    scrollToNextSection();
  }, [animateScrollTo, prefersReducedMotion]);

  const keyframes = HERO_RESPONSIVE_KEYFRAMES[viewportMode];

  return (
    <header
      id="top"
      ref={containerRef}
      style={
        prefersReducedMotion
          ? undefined
          : { height: HERO_SCROLL_CONFIG.outerHeightCss }
      }
      className={
        prefersReducedMotion
          ? 'relative h-[100svh] w-full overflow-hidden bg-white'
          : 'relative w-full bg-white'
      }
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-white">
        {/* Layer 1 — Sky Background */}
        <HeroSkyLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />

        {/* Layer 2 — Floral Scenery */}
        <HeroFloralLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />

        {/* Layer 3 — Bride and Groom Hands */}
        <HeroHandsLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />

        {/* Layer 4 — Couple Names & Wedding Typography */}
        <HeroTypographyLayer
          progress={activeProgress}
          keyframes={keyframes}
          mode={viewportMode}
        />

        {/* Layer 5 — Tap to Open Interaction */}
        <HeroTapInteraction
          progress={activeProgress}
          keyframes={keyframes}
          onTap={handleTapToOpen}
          isPastFrame1={isPastFrame1}
        />
      </div>
    </header>
  );
}
