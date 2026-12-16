import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Hero } from './components/Hero';
import { WeddingCeremonySection } from './components/WeddingCeremonySection';
import { Countdown } from './components/Countdown';
import { Invitation } from './components/Invitation';
import { Venue } from './components/Venue';
import { Actions } from './components/Actions';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import { MusicToggle } from './components/MusicToggle';
import { WEDDING_CONFIG } from './config/weddingConfig';
import { ambientAudio } from './utils/ambientMusic';

export default function App() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [showMobileBar, setShowMobileBar] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isCalendarSheetOpen, setIsCalendarSheetOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const invitationContentRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3400);
  }, []);

  useEffect(() => {
    ambientAudio.configure(WEDDING_CONFIG.optional.musicUrl);
    return () => {
      ambientAudio.dispose();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Reveal the mobile sticky action bar only after scrolling past both cinematic scenes
  useEffect(() => {
    const contentEl = invitationContentRef.current;
    if (!contentEl) return;

    const updateVisibility = () => {
      const rect = contentEl.getBoundingClientRect();
      const enteredContent = rect.top <= window.innerHeight * 0.72;
      setShowMobileBar((prev) => (prev === enteredContent ? prev : enteredContent));
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying) {
      ambientAudio.stop();
      setIsMusicPlaying(false);
      showToast('Background music muted.');
    } else {
      const started = ambientAudio.start();
      if (started) {
        setIsMusicPlaying(true);
        showToast('Soft wedding ambiance playing.');
      }
    }
  }, [isMusicPlaying, showToast]);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {/* Keyboard Skip Navigation Link */}
      <a
        href="#details"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
      >
        Skip to wedding ceremony
      </a>

      {/* Discreet Optional Music Toggle — Muted by Default */}
      <MusicToggle
        isPlaying={isMusicPlaying}
        onToggle={handleToggleMusic}
        variant="page"
      />

      {/* Scene 1: Modern Full-Screen Scroll-Driven Wedding Hero */}
      <Hero />

      <main>
        {/* Scene 2: Scroll-Driven Watercolor Wedding Ceremony Reveal */}
        <WeddingCeremonySection />

        {/* Scene 3+: Existing Invitation Content */}
        <div ref={invitationContentRef}>
          <Countdown />
          <Invitation />
          <Venue onNotify={showToast} />
          <Actions onNotify={showToast} />
        </div>
      </main>

      <Footer />

      {/* Sticky Mobile Bottom Bar Appears Once Scrolled Into Invitation Content */}
      {showMobileBar && (
        <MobileActionBar
          isCalendarSheetOpen={isCalendarSheetOpen}
          onOpenCalendarSheet={() => setIsCalendarSheetOpen(true)}
          onCloseCalendarSheet={() => setIsCalendarSheetOpen(false)}
          onNotify={showToast}
        />
      )}

      {/* Accessible Non-Blocking Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none fixed inset-x-4 bottom-24 z-[70] mx-auto max-w-sm rounded-xl border border-primary-border bg-primary-pressed px-4 py-3 text-center text-sm text-white shadow-lg md:bottom-6"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
