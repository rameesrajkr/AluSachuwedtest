import { Volume2, VolumeX } from 'lucide-react';

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
  variant?: 'cover' | 'page';
}

export function MusicToggle({
  isPlaying,
  onToggle,
  variant = 'page',
}: MusicToggleProps) {
  const isCover = variant === 'cover';

  return (
    <button
      type="button"
      onClick={(event) => {
        event.stopPropagation();
        onToggle();
      }}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? 'Mute background music' : 'Play soft background music'}
      title={isPlaying ? 'Mute music' : 'Play soft music'}
      className={`fixed top-4 right-4 z-[60] inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap backdrop-blur-md transition-colors active:scale-95 sm:top-5 sm:right-5 ${
        isCover
          ? 'border border-primary-border/50 bg-[#2A1624]/65 text-primary-surface hover:bg-[#2A1624]/85'
          : 'border border-primary-border bg-primary-surface/92 text-primary-pressed shadow-[0_6px_20px_-8px_rgba(207,54,173,0.24)] hover:border-primary hover:bg-primary-light/65 hover:text-primary-hover active:bg-primary-light'
      }`}
    >
      {isPlaying ? (
        <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <VolumeX className="h-4 w-4 shrink-0 opacity-80" aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{isPlaying ? 'Music On' : 'Music Off'}</span>
    </button>
  );
}
