/**
 * Centralized Wedding Ceremony Section Scroll-Driven Animation Config
 * -------------------------------------------------------------------
 * Adjust scales, vertical offsets, scroll container height, scrub smoothing,
 * and responsive keyframes for Mobile, Tablet, and Desktop from this file.
 */

export const CEREMONY_ASSETS = {
  /** Soft watercolor sky, clouds, coconut palm leaves & pink lotus lake (1920x1080) */
  background: '/assets/aistudio/image_5_5448c012.png',
  /** Transparent watercolor-style portrait of bride & groom (582x630) */
  portrait: '/assets/aistudio/Watercolour_Portrait_of_Couple_in_Traditional_Attire_2_13470637.png',
  /** Transparent Malayalam "താലികെട്ട്‌" title with flourishes & red hearts (623x208) */
  malayalamTitle: '/assets/aistudio/image_7_2a4e674e.png',
  /** Transparent white handwritten typography sheet containing Date & Venue (947x413) */
  typographySheet: '/assets/aistudio/Frame_1_9cd54c70.png',
} as const;

/**
 * Exact visible pixel bounds inside uploaded PNG assets so positioning
 * matches visible ink/subject boundaries rather than outer transparent padding.
 */
export const CEREMONY_ASSET_CROPS = {
  /** image_7_2a4e674e.png (623x208): visible 65..555 (491w) x 25..193 (169h) */
  malayalam: {
    aspectRatio: '491 / 169',
    imgWidthPct: (623 / 491) * 100,
    imgHeightPct: (208 / 169) * 100,
    imgLeftPct: -(65 / 491) * 100,
    imgTopPct: -(25 / 169) * 100,
  },
  /** Frame_1_9cd54c70.png (947x413): Date "09 January 2027" visible 93..851 (759w) x 189..302 (114h) */
  date: {
    aspectRatio: '759 / 114',
    imgWidthPct: (947 / 759) * 100,
    imgHeightPct: (413 / 114) * 100,
    imgLeftPct: -(93 / 759) * 100,
    imgTopPct: -(189 / 114) * 100,
  },
  /** Frame_1_9cd54c70.png (947x413): Venue "Guruvayur Sree Krishna Temple" visible 0..935 (936w) x 333..412 (80h) */
  venueSingleLine: {
    aspectRatio: '936 / 80',
    imgWidthPct: (947 / 936) * 100,
    imgHeightPct: (413 / 80) * 100,
    imgLeftPct: 0,
    imgTopPct: -(333 / 80) * 100,
  },
  /** Mobile balanced 2-line wrap split cleanly at the 15px gap (x=461..475) */
  venueLine1: {
    aspectRatio: '461 / 80',
    imgWidthPct: (947 / 461) * 100,
    imgHeightPct: (413 / 80) * 100,
    imgLeftPct: 0,
    imgTopPct: -(333 / 80) * 100,
  },
  venueLine2: {
    aspectRatio: '460 / 80',
    imgWidthPct: (947 / 460) * 100,
    imgHeightPct: (413 / 80) * 100,
    imgLeftPct: -(476 / 460) * 100,
    imgTopPct: -(333 / 80) * 100,
  },
} as const;

export const CEREMONY_SCROLL_CONFIG = {
  /** Tall scroll track holding the 100svh pinned ceremony experience */
  outerHeightCss: '220svh',
  /** Normalized scroll stops aligned to the 5 ceremony reveal stages */
  timelineStops: [0, 0.15, 0.4, 0.7, 0.85, 1] as number[],
  /** Smooth 0.6s–0.8s scrub inertia */
  scrubSpring: {
    stiffness: 115,
    damping: 25,
    mass: 0.4,
    restDelta: 0.0005,
  },
} as const;

export type CeremonyViewportMode = 'mobile' | 'tablet' | 'desktop';

export interface CeremonyLayerKeyframes {
  background: {
    y: string[];
    scale: number[];
  };
  portrait: {
    /** Visible top of groom's hair (compensates for 4.6% PNG top padding inside layer) */
    top: string[];
    scale: number[];
  };
  malayalam: {
    top: string[];
    scale: number[];
  };
  date: {
    opacity: number[];
    y: number[];
    scale: number[];
    finalTop: string;
  };
  venue: {
    opacity: number[];
    y: number[];
    finalTop: string;
  };
}

/**
 * Keyframes map 1:1 to timelineStops:
 * [ 0% (Frame 3), 15%, 40%, 70%, 85% (Frame 4 settled), 100% (Hold) ]
 */
export const CEREMONY_RESPONSIVE_KEYFRAMES: Record<
  CeremonyViewportMode,
  CeremonyLayerKeyframes
> = {
  desktop: {
    background: {
      y: ['0%', '-1.5%', '-4.5%', '-8.5%', '-10.5%', '-10.5%'],
      scale: [1.02, 1.018, 1.012, 1.004, 1, 1],
    },
    portrait: {
      top: ['66.5svh', '62.5svh', '53.5svh', '46svh', '44.5svh', '44.5svh'],
      scale: [1.02, 1.015, 1.008, 1, 1, 1],
    },
    malayalam: {
      top: ['49.5svh', '36svh', '5.8svh', '4.5svh', '4.5svh', '4.5svh'],
      scale: [1, 0.94, 0.8, 0.75, 0.75, 0.75],
    },
    date: {
      opacity: [0, 0, 0.2, 1, 1, 1],
      y: [30, 30, 22, 2, 0, 0],
      scale: [0.96, 0.96, 0.98, 1, 1, 1],
      finalTop: '20.5svh',
    },
    venue: {
      opacity: [0, 0, 0.05, 0.85, 1, 1],
      y: [25, 25, 20, 4, 0, 0],
      finalTop: '33.5svh',
    },
  },

  tablet: {
    background: {
      y: ['0%', '-1.5%', '-4%', '-7.5%', '-9.5%', '-9.5%'],
      scale: [1.03, 1.025, 1.015, 1.005, 1, 1],
    },
    portrait: {
      top: ['63svh', '59svh', '51.5svh', '45.5svh', '44svh', '44svh'],
      scale: [1.02, 1.015, 1.006, 1, 1, 1],
    },
    malayalam: {
      top: ['46svh', '34svh', '8svh', '5svh', '5svh', '5svh'],
      scale: [1, 0.94, 0.8, 0.75, 0.75, 0.75],
    },
    date: {
      opacity: [0, 0, 0.2, 1, 1, 1],
      y: [28, 28, 20, 2, 0, 0],
      scale: [0.96, 0.96, 0.98, 1, 1, 1],
      finalTop: '19.5svh',
    },
    venue: {
      opacity: [0, 0, 0.05, 0.85, 1, 1],
      y: [24, 24, 18, 4, 0, 0],
      finalTop: '31.5svh',
    },
  },

  mobile: {
    background: {
      y: ['0%', '-1.5%', '-4%', '-7.5%', '-9.5%', '-9.5%'],
      scale: [1.04, 1.03, 1.018, 1.006, 1, 1],
    },
    portrait: {
      top: ['60svh', '56.5svh', '50svh', '45svh', '43.5svh', '43.5svh'],
      scale: [1.02, 1.015, 1.005, 1, 1, 1],
    },
    malayalam: {
      top: ['43.5svh', '32svh', '9svh', '6svh', '6svh', '6svh'],
      scale: [1, 0.94, 0.81, 0.76, 0.76, 0.76],
    },
    date: {
      opacity: [0, 0, 0.22, 1, 1, 1],
      y: [24, 24, 16, 2, 0, 0],
      scale: [0.96, 0.96, 0.98, 1, 1, 1],
      finalTop: '17.5svh',
    },
    venue: {
      opacity: [0, 0, 0.05, 0.85, 1, 1],
      y: [20, 20, 15, 3, 0, 0],
      finalTop: '26.5svh',
    },
  },
};

export function resolveCeremonyViewportMode(
  width: number,
  height: number
): CeremonyViewportMode {
  if (width < 768) return 'mobile';
  if (width < 1024 && height > width) return 'tablet';
  return 'desktop';
}
