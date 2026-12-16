/**
 * Centralized Hero Scroll-Driven Animation Configuration
 * ------------------------------------------------------
 * Adjust scales, vertical offsets, scroll container height, scrub smoothing,
 * and responsive breakpoints for Mobile, Tablet, and Desktop from this file.
 */

export const HERO_ASSETS = {
  /** Composite white-to-blue sky + bottom pink bougainvillea image (1920x1080) */
  skyAndFlowers: '/assets/aistudio/image_4_7f440248.png',
  /** Bride & groom holding hands transparent foreground PNG (2056x686) */
  hands: '/assets/aistudio/image_2_2b884772.png',
  /** Handwritten magenta script couple names transparent PNG (534x65) */
  coupleNames: '/assets/aistudio/Aleesha___Ramees_Raj_90af61e8.png',
  /** Handwritten magenta script "Wedding" title transparent PNG (493x144) */
  weddingTitle: '/assets/aistudio/Wedding_40e61789.png',
} as const;

export const HERO_SCROLL_CONFIG = {
  /** Total scroll height for the pinned reveal experience */
  outerHeightCss: '220svh',
  /** Normalized scroll progress keyframes aligned to the 4 cinematic phases */
  timelineStops: [0, 0.2, 0.55, 0.85, 1] as number[],
  /** Spring scrub smoothing (~0.6s–0.9s organic inertia) */
  scrubSpring: {
    stiffness: 115,
    damping: 25,
    mass: 0.4,
    restDelta: 0.0005,
  },
  /** Target scroll progress when "Tap to Open" animates to Frame 2 */
  frame2SettleProgress: 0.92,
  /** Threshold above which tapping "Tap to Open" scrolls past the hero to #countdown */
  frame2CompletedThreshold: 0.78,
  /** Smooth programmatic scroll duration (ms) for "Tap to Open" */
  tapToOpenScrollDurationMs: 1450,
} as const;

export type HeroViewportMode = 'mobile' | 'tablet' | 'desktop';

export interface HeroLayerKeyframes {
  sky: {
    y: string[];
    scale: number[];
  };
  flowers: {
    y: string[];
    scale: number[];
    opacity: number[];
  };
  hands: {
    scale: number[];
    y: string[];
  };
  coupleNames: {
    scale: number[];
    y: string[];
  };
  weddingTitle: {
    opacity: number[];
    y: number[];
    scale: number[];
  };
  tapToOpen: {
    y: string[];
    opacity: number[];
  };
}

/**
 * Keyframes correspond 1:1 to timelineStops:
 * [ 0% (Frame 1), 20%, 55%, 85% (Frame 2 settled), 100% (Hold) ]
 */
export const HERO_RESPONSIVE_KEYFRAMES: Record<HeroViewportMode, HeroLayerKeyframes> = {
  desktop: {
    sky: {
      y: ['14%', '9%', '2%', '-4%', '-4%'],
      scale: [1.92, 1.84, 1.7, 1.62, 1.62],
    },
    flowers: {
      y: ['60%', '48%', '22%', '2%', '2%'],
      scale: [1.08, 1.05, 1.02, 1, 1],
      opacity: [0, 0.08, 0.88, 1, 1],
    },
    hands: {
      scale: [1.155, 1.115, 1.045, 1, 1],
      y: ['-2svh', '-2.3svh', '-2.9svh', '-3.5svh', '-3.5svh'],
    },
    coupleNames: {
      scale: [1, 0.89, 0.67, 0.58, 0.58],
      y: ['69.5svh', '64.5svh', '56.4svh', '54.6svh', '54.6svh'],
    },
    weddingTitle: {
      opacity: [0, 0, 0.38, 1, 1],
      y: [40, 40, 26, 0, 0],
      scale: [0.95, 0.95, 0.98, 1, 1],
    },
    tapToOpen: {
      y: ['85svh', '84.6svh', '83.2svh', '80.5svh', '80.5svh'],
      opacity: [1, 1, 1, 1, 1],
    },
  },

  tablet: {
    sky: {
      y: ['14%', '9%', '2%', '-3%', '-3%'],
      scale: [1.9, 1.82, 1.68, 1.6, 1.6],
    },
    flowers: {
      y: ['60%', '48%', '20%', '2%', '2%'],
      scale: [1.06, 1.04, 1.02, 1, 1],
      opacity: [0, 0.08, 0.88, 1, 1],
    },
    hands: {
      scale: [1.18, 1.14, 1.06, 1, 1],
      y: ['2svh', '1svh', '-0.5svh', '-1.5svh', '-1.5svh'],
    },
    coupleNames: {
      scale: [1, 0.9, 0.72, 0.6, 0.6],
      y: ['60svh', '57.5svh', '52.5svh', '49svh', '49svh'],
    },
    weddingTitle: {
      opacity: [0, 0, 0.65, 1, 1],
      y: [35, 35, 12, 0, 0],
      scale: [0.95, 0.95, 0.98, 1, 1],
    },
    tapToOpen: {
      y: ['72svh', '71.5svh', '70.5svh', '69.5svh', '69.5svh'],
      opacity: [1, 1, 1, 1, 1],
    },
  },

  mobile: {
    sky: {
      y: ['14%', '9%', '2%', '-2%', '-2%'],
      scale: [1.9, 1.82, 1.68, 1.6, 1.6],
    },
    flowers: {
      y: ['62%', '48%', '20%', '0%', '0%'],
      scale: [1.06, 1.04, 1.02, 1, 1],
      opacity: [0, 0.08, 0.88, 1, 1],
    },
    hands: {
      scale: [1.18, 1.14, 1.06, 1, 1],
      y: ['3.5svh', '2.5svh', '0.5svh', '-1svh', '-1svh'],
    },
    coupleNames: {
      scale: [1, 0.91, 0.74, 0.64, 0.64],
      y: ['55svh', '52.5svh', '47svh', '43svh', '43svh'],
    },
    weddingTitle: {
      opacity: [0, 0, 0.68, 1, 1],
      y: [35, 35, 12, 0, 0],
      scale: [0.95, 0.95, 0.98, 1, 1],
    },
    tapToOpen: {
      y: ['66.5svh', '66svh', '65svh', '64svh', '64svh'],
      opacity: [1, 1, 1, 1, 1],
    },
  },
};

export function resolveHeroViewportMode(width: number, height: number): HeroViewportMode {
  if (width < 768) return 'mobile';
  if (width < 1024 && height > width) return 'tablet';
  return 'desktop';
}
