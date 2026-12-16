import { motion, type MotionValue, useTransform } from 'motion/react';
import {
  CEREMONY_ASSETS,
  CEREMONY_ASSET_CROPS,
  CEREMONY_SCROLL_CONFIG,
  type CeremonyLayerKeyframes,
  type CeremonyViewportMode,
} from '../../config/ceremonyAnimationConfig';

interface CeremonyLayerProps {
  progress: MotionValue<number>;
  keyframes: CeremonyLayerKeyframes;
  mode: CeremonyViewportMode;
}

const STOPS = CEREMONY_SCROLL_CONFIG.timelineStops;

/**
 * Layer 1 — Soft watercolor landscape (blue sky, clouds, coconut palms, lotus lake)
 */
export function CeremonyBackgroundLayer({
  progress,
  keyframes,
  mode,
}: CeremonyLayerProps) {
  const bgY = useTransform(progress, STOPS, keyframes.background.y);
  const bgScale = useTransform(progress, STOPS, keyframes.background.scale);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden bg-[#5BB7EB]">
      <motion.div
        style={{
          y: bgY,
          scale: bgScale,
          transformOrigin: '50% 50%',
        }}
        className="h-[114%] w-full will-change-transform"
      >
        <img
          src={CEREMONY_ASSETS.background}
          alt=""
          aria-hidden="true"
          decoding="async"
          className={`h-full w-full object-cover ${
            mode === 'mobile' ? 'object-[70%_50%]' : 'object-[60%_50%]'
          }`}
        />
      </motion.div>
    </div>
  );
}

/**
 * Layer 2 — Transparent watercolor portrait of bride and groom rising from bottom
 */
export function CeremonyPortraitLayer({
  progress,
  keyframes,
  mode,
}: CeremonyLayerProps) {
  const portraitTop = useTransform(progress, STOPS, keyframes.portrait.top);
  const portraitScale = useTransform(progress, STOPS, keyframes.portrait.scale);

  const isMobile = mode === 'mobile';
  const isTablet = mode === 'tablet';

  return (
    <motion.div
      style={{
        top: portraitTop,
        scale: portraitScale,
        transformOrigin: '50% 0%',
      }}
      className="pointer-events-none absolute inset-x-0 z-20 flex justify-center will-change-transform"
    >
      {/* Compensate -4.6% for the transparent top margin above groom's hair */}
      <img
        src={CEREMONY_ASSETS.portrait}
        alt="Watercolor portrait of bride Aleesha and groom Ramees Raj in traditional Kerala wedding attire"
        decoding="async"
        className={`h-auto max-w-none -translate-y-[4.6%] object-contain select-none ${
          isMobile
            ? 'w-[clamp(280px,max(84vw,55.5svh),58svh)]'
            : isTablet
              ? 'w-[clamp(340px,54svh,480px)]'
              : 'w-[clamp(300px,55.5svh,60svh)]'
        }`}
      />
    </motion.div>
  );
}

/**
 * Layer 3 — Malayalam "താലികെട്ട്‌" typography rising from lower-middle to top center
 */
export function CeremonyMalayalamLayer({
  progress,
  keyframes,
  mode,
}: CeremonyLayerProps) {
  const titleTop = useTransform(progress, STOPS, keyframes.malayalam.top);
  const titleScale = useTransform(progress, STOPS, keyframes.malayalam.scale);
  const crop = CEREMONY_ASSET_CROPS.malayalam;

  const isMobile = mode === 'mobile';
  const isTablet = mode === 'tablet';

  return (
    <motion.h2
      style={{
        top: titleTop,
        scale: titleScale,
        transformOrigin: '50% 0%',
      }}
      className="pointer-events-none absolute inset-x-0 z-30 flex justify-center px-4 will-change-transform"
    >
      <div
        style={{ aspectRatio: crop.aspectRatio }}
        className={`relative overflow-hidden ${
          isMobile
            ? 'w-[60vw] max-w-[300px]'
            : isTablet
              ? 'w-[min(34vw,44svh)] max-w-[360px]'
              : 'w-[min(25.5vw,45.3svh)] max-w-[520px]'
        }`}
      >
        <img
          src={CEREMONY_ASSETS.malayalamTitle}
          alt="താലികെട്ട്‌"
          decoding="async"
          style={{
            width: `${crop.imgWidthPct}%`,
            height: `${crop.imgHeightPct}%`,
            left: `${crop.imgLeftPct}%`,
            top: `${crop.imgTopPct}%`,
          }}
          className="absolute max-w-none select-none"
        />
      </div>
    </motion.h2>
  );
}

/**
 * Layer 4 — Handwritten "09 January 2027" date fading in smoothly below title
 */
export function CeremonyDateLayer({
  progress,
  keyframes,
  mode,
}: CeremonyLayerProps) {
  const dateOpacity = useTransform(progress, STOPS, keyframes.date.opacity);
  const dateY = useTransform(progress, STOPS, keyframes.date.y);
  const dateScale = useTransform(progress, STOPS, keyframes.date.scale);
  const crop = CEREMONY_ASSET_CROPS.date;

  const isMobile = mode === 'mobile';
  const isTablet = mode === 'tablet';

  return (
    <motion.div
      style={{
        top: keyframes.date.finalTop,
        opacity: dateOpacity,
        y: dateY,
        scale: dateScale,
        transformOrigin: '50% 50%',
      }}
      className="pointer-events-none absolute inset-x-0 z-40 flex justify-center px-4 will-change-transform"
    >
      <div
        style={{ aspectRatio: crop.aspectRatio }}
        className={`relative overflow-hidden ${
          isMobile
            ? 'w-[80vw] max-w-[360px]'
            : isTablet
              ? 'w-[min(52vw,68svh)] max-w-[540px]'
              : 'w-[min(39.5vw,70svh)] max-w-[780px]'
        }`}
      >
        <img
          src={CEREMONY_ASSETS.typographySheet}
          alt="09 January 2027"
          decoding="async"
          style={{
            width: `${crop.imgWidthPct}%`,
            height: `${crop.imgHeightPct}%`,
            left: `${crop.imgLeftPct}%`,
            top: `${crop.imgTopPct}%`,
          }}
          className="absolute max-w-none select-none"
        />
      </div>
    </motion.div>
  );
}

/**
 * Layer 5 — Handwritten "Guruvayur Sree Krishna Temple" venue revealing below the date
 */
export function CeremonyVenueLayer({
  progress,
  keyframes,
  mode,
}: CeremonyLayerProps) {
  const venueOpacity = useTransform(progress, STOPS, keyframes.venue.opacity);
  const venueY = useTransform(progress, STOPS, keyframes.venue.y);

  const isMobile = mode === 'mobile';
  const isTablet = mode === 'tablet';
  const singleCrop = CEREMONY_ASSET_CROPS.venueSingleLine;
  const line1Crop = CEREMONY_ASSET_CROPS.venueLine1;
  const line2Crop = CEREMONY_ASSET_CROPS.venueLine2;

  return (
    <motion.div
      style={{
        top: keyframes.venue.finalTop,
        opacity: venueOpacity,
        y: venueY,
      }}
      className="pointer-events-none absolute inset-x-0 z-50 flex justify-center px-4 will-change-transform"
    >
      {isMobile ? (
        /* Balanced two-line mobile layout split cleanly at the uploaded asset's word gap */
        <div
          className="flex flex-col items-center gap-1.5"
          role="img"
          aria-label="Guruvayur Sree Krishna Temple"
        >
          <div
            style={{ aspectRatio: line1Crop.aspectRatio }}
            className="relative w-[58vw] max-w-[260px] overflow-hidden"
          >
            <img
              src={CEREMONY_ASSETS.typographySheet}
              alt=""
              aria-hidden="true"
              decoding="async"
              style={{
                width: `${line1Crop.imgWidthPct}%`,
                height: `${line1Crop.imgHeightPct}%`,
                left: `${line1Crop.imgLeftPct}%`,
                top: `${line1Crop.imgTopPct}%`,
              }}
              className="absolute max-w-none select-none"
            />
          </div>
          <div
            style={{ aspectRatio: line2Crop.aspectRatio }}
            className="relative w-[58vw] max-w-[260px] overflow-hidden"
          >
            <img
              src={CEREMONY_ASSETS.typographySheet}
              alt=""
              aria-hidden="true"
              decoding="async"
              style={{
                width: `${line2Crop.imgWidthPct}%`,
                height: `${line2Crop.imgHeightPct}%`,
                left: `${line2Crop.imgLeftPct}%`,
                top: `${line2Crop.imgTopPct}%`,
              }}
              className="absolute max-w-none select-none"
            />
          </div>
        </div>
      ) : (
        <div
          style={{ aspectRatio: singleCrop.aspectRatio }}
          className={`relative overflow-hidden ${
            isTablet
              ? 'w-[min(66vw,84svh)] max-w-[680px]'
              : 'w-[min(49vw,87svh)] max-w-[960px]'
          }`}
        >
          <img
            src={CEREMONY_ASSETS.typographySheet}
            alt="Guruvayur Sree Krishna Temple"
            decoding="async"
            style={{
              width: `${singleCrop.imgWidthPct}%`,
              height: `${singleCrop.imgHeightPct}%`,
              left: `${singleCrop.imgLeftPct}%`,
              top: `${singleCrop.imgTopPct}%`,
            }}
            className="absolute max-w-none select-none"
          />
        </div>
      )}
    </motion.div>
  );
}
