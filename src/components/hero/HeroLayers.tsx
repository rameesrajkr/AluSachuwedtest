import { ArrowDown } from 'lucide-react';
import { motion, type MotionValue, useTransform } from 'motion/react';
import {
  HERO_ASSETS,
  HERO_SCROLL_CONFIG,
  type HeroLayerKeyframes,
  type HeroViewportMode,
} from '../../config/heroAnimationConfig';

interface HeroLayerProps {
  progress: MotionValue<number>;
  keyframes: HeroLayerKeyframes;
  mode: HeroViewportMode;
}

const STOPS = HERO_SCROLL_CONFIG.timelineStops;

/**
 * Layer 1 — Sky background (white top transitioning smoothly to light blue sky)
 */
export function HeroSkyLayer({ progress, keyframes }: HeroLayerProps) {
  const skyY = useTransform(progress, STOPS, keyframes.sky.y);
  const skyScale = useTransform(progress, STOPS, keyframes.sky.scale);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #FFFFFF 0%, #FFFFFF 38%, #CDE7FE 100%)',
      }}
    >
      <motion.div
        style={{
          y: skyY,
          scale: skyScale,
          transformOrigin: '50% 0%',
        }}
        className="h-full w-full will-change-transform"
      >
        <img
          src={HERO_ASSETS.skyAndFlowers}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, #000 0%, #000 44%, transparent 51%)',
            maskImage:
              'linear-gradient(to bottom, #000 0%, #000 44%, transparent 51%)',
          }}
          className="h-full w-full object-cover object-top"
        />
      </motion.div>
    </div>
  );
}

/**
 * Layer 2 — Pink bougainvillea floral scenery rising faster from the bottom
 */
export function HeroFloralLayer({ progress, keyframes, mode }: HeroLayerProps) {
  const flowerY = useTransform(progress, STOPS, keyframes.flowers.y);
  const flowerScale = useTransform(progress, STOPS, keyframes.flowers.scale);
  const flowerOpacity = useTransform(progress, STOPS, keyframes.flowers.opacity);

  const isPortrait = mode === 'mobile' || mode === 'tablet';

  return (
    <motion.div
      style={{
        y: flowerY,
        scale: flowerScale,
        opacity: flowerOpacity,
        transformOrigin: '50% 100%',
      }}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden will-change-transform"
    >
      {isPortrait ? (
        /* Portrait recomposition: keeps lush left & right floral edges framing the bottom without crowding center text */
        <div className="absolute inset-x-0 bottom-0 flex h-[54svh] justify-center overflow-hidden">
          <img
            src={HERO_ASSETS.skyAndFlowers}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 14%, rgba(0,0,0,0.45) 30%, #000 46%)',
              maskImage:
                'linear-gradient(to bottom, transparent 14%, rgba(0,0,0,0.45) 30%, #000 46%)',
            }}
            className="h-full w-[172vw] max-w-none shrink-0 object-cover object-bottom sm:w-[138vw]"
          />
        </div>
      ) : (
        /* Desktop 16:9 composition: feathered at 42%-51% so only the lower floral half parallax-rises over the sky */
        <img
          src={HERO_ASSETS.skyAndFlowers}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 42%, rgba(0,0,0,0.45) 47%, #000 51%)',
            maskImage:
              'linear-gradient(to bottom, transparent 42%, rgba(0,0,0,0.45) 47%, #000 51%)',
          }}
          className="h-[104%] w-full object-cover object-bottom"
        />
      )}
    </motion.div>
  );
}

/**
 * Layer 3 — Bride and groom holding hands transparent foreground PNG
 */
export function HeroHandsLayer({ progress, keyframes, mode }: HeroLayerProps) {
  const handsScale = useTransform(progress, STOPS, keyframes.hands.scale);
  const handsY = useTransform(progress, STOPS, keyframes.hands.y);

  const isPortrait = mode === 'mobile' || mode === 'tablet';

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center overflow-visible">
      <motion.div
        style={{
          scale: handsScale,
          y: handsY,
          transformOrigin: isPortrait ? '47% 10%' : '50% 0%',
        }}
        className="flex justify-center will-change-transform"
      >
        {isPortrait ? (
          /* Mobile & Portrait Tablet: natural aspect ratio, clasped hands centered while arms extend naturally past side edges */
          <img
            src={HERO_ASSETS.hands}
            alt="Bride and groom holding hands"
            fetchPriority="high"
            decoding="async"
            className="h-[39svh] w-auto max-w-none translate-x-[3.5%] object-contain select-none sm:h-[43svh]"
          />
        ) : (
          /* Desktop: height-constrained in svh so hands never overlap typography across 16:9, 16:10, or ultrawide displays */
          <img
            src={HERO_ASSETS.hands}
            alt="Bride and groom holding hands"
            fetchPriority="high"
            decoding="async"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, #000 1.2%, #000 98.8%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, transparent 0%, #000 1.2%, #000 98.8%, transparent 100%)',
            }}
            className="h-[60svh] w-auto max-w-none object-contain select-none"
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Layer 4 — Continuous Couple Names ("Aleesha & Ramees Raj") + Revealed "Wedding" Title
 */
export function HeroTypographyLayer({ progress, keyframes, mode }: HeroLayerProps) {
  const namesScale = useTransform(progress, STOPS, keyframes.coupleNames.scale);
  const namesY = useTransform(progress, STOPS, keyframes.coupleNames.y);

  const weddingOpacity = useTransform(progress, STOPS, keyframes.weddingTitle.opacity);
  const weddingY = useTransform(progress, STOPS, keyframes.weddingTitle.y);
  const weddingScale = useTransform(progress, STOPS, keyframes.weddingTitle.scale);

  const weddingTop =
    mode === 'mobile' ? '50svh' : mode === 'tablet' ? '54.5svh' : '64.8svh';

  return (
    <div className="pointer-events-none absolute inset-0 z-40">
      {/* Single continuous couple-name element that scales down & glides upward */}
      <motion.h1
        style={{
          top: namesY,
          scale: namesScale,
          transformOrigin: '50% 50%',
        }}
        className="absolute inset-x-0 flex justify-center px-4 will-change-transform"
      >
        <img
          src={HERO_ASSETS.coupleNames}
          alt="Aleesha & Ramees Raj"
          fetchPriority="high"
          decoding="async"
          className="h-auto w-[88vw] max-w-[440px] object-contain select-none md:w-[min(49vw,88svh)] md:max-w-[920px]"
        />
      </motion.h1>

      {/* "Wedding" title: completely hidden in Frame 1, fades & rises smoothly into Frame 2 */}
      <motion.div
        style={{
          top: weddingTop,
          opacity: weddingOpacity,
          y: weddingY,
          scale: weddingScale,
          transformOrigin: '50% 50%',
        }}
        className="absolute inset-x-0 flex justify-center px-4 will-change-transform"
      >
        <img
          src={HERO_ASSETS.weddingTitle}
          alt="Wedding"
          fetchPriority="high"
          decoding="async"
          className="h-auto w-[clamp(210px,56vw,300px)] object-contain select-none md:w-[min(26vw,46svh)] md:max-w-[460px]"
        />
      </motion.div>
    </div>
  );
}

interface HeroTapInteractionProps {
  progress: MotionValue<number>;
  keyframes: HeroLayerKeyframes;
  onTap: () => void;
  isPastFrame1: boolean;
}

/**
 * Layer 5 — Understated minimal sans-serif "scroll down" interaction with down arrow
 */
export function HeroTapInteraction({
  progress,
  keyframes,
  onTap,
  isPastFrame1,
}: HeroTapInteractionProps) {
  const tapY = useTransform(progress, STOPS, keyframes.tapToOpen.y);
  const tapOpacity = useTransform(progress, STOPS, keyframes.tapToOpen.opacity);

  return (
    <motion.div
      style={{
        top: tapY,
        opacity: tapOpacity,
      }}
      className="pointer-events-none absolute inset-x-0 z-50 flex justify-center will-change-transform"
    >
      <button
        type="button"
        onClick={onTap}
        aria-label={
          isPastFrame1
            ? 'Scroll down to wedding details'
            : 'Scroll down to reveal the wedding invitation'
        }
        className="group pointer-events-auto inline-flex min-h-[44px] min-w-[44px] cursor-pointer flex-col items-center justify-center gap-1 bg-transparent px-4 py-2 font-sans text-[12px] leading-none font-light tracking-[0.06em] text-primary-pressed drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)] transition-colors duration-200 hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary active:text-primary-pressed active:opacity-80 sm:text-[13px]"
      >
        <span>scroll down</span>
        <ArrowDown
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </button>
    </motion.div>
  );
}
