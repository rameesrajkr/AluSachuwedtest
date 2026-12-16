/**
 * Lightweight Web Audio Ambient Music Engine
 * ------------------------------------------
 * Plays a whisper-soft sacred Carnatic tanpura drone & gentle Mohanam raga chimes
 * using native Web Audio API (zero external downloads, instant playback on tap).
 * If a custom MP3/M4A file path is configured in weddingConfig.optional.musicUrl,
 * it seamlessly uses HTML5 Audio instead.
 */

class WeddingAmbientAudio {
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private chimeTimer: number | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private customUrl = '';

  public configure(customMusicUrl: string) {
    this.customUrl = customMusicUrl.trim();
  }

  public start(): boolean {
    if (this.isPlaying) return true;

    // Use custom audio track if provided in weddingConfig.ts
    if (this.customUrl) {
      try {
        if (!this.htmlAudio) {
          this.htmlAudio = new Audio(this.customUrl);
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = 0.28;
        }
        const playPromise = this.htmlAudio.play();
        if (playPromise) {
          playPromise.catch(() => {
            this.isPlaying = false;
          });
        }
        this.isPlaying = true;
        return true;
      } catch {
        return false;
      }
    }

    // Synthesize soft tanpura-inspired ambient pad & gentle Mohanam pentatonic chimes
    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioContextCtor) return false;

      if (!this.audioCtx) {
        this.audioCtx = new AudioContextCtor();
      }

      if (this.audioCtx.state === 'suspended') {
        void this.audioCtx.resume();
      }

      const ctx = this.audioCtx;
      const now = ctx.currentTime;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.14, now + 1.6);

      // Warm low-pass filter to keep timbre silky and meditative
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, now);
      filter.Q.setValueAtTime(0.7, now);

      filter.connect(master);
      master.connect(ctx.destination);
      this.masterGain = master;

      // Soft Sa - Pa - Sa (C3, G3, C4) drone voices with subtle organic detuning
      const droneFrequencies = [
        { freq: 130.81, gain: 0.22, type: 'sine' as OscillatorType },
        { freq: 131.15, gain: 0.14, type: 'triangle' as OscillatorType },
        { freq: 196.0, gain: 0.16, type: 'sine' as OscillatorType },
        { freq: 261.63, gain: 0.12, type: 'sine' as OscillatorType },
      ];

      this.oscillators = droneFrequencies.map(({ freq, gain, type }) => {
        const osc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        voiceGain.gain.setValueAtTime(gain, now);
        osc.connect(voiceGain);
        voiceGain.connect(filter);
        osc.start(now);
        return osc;
      });

      // Occasional delicate Mohanam pentatonic bell notes (C5, D5, E5, G5, A5)
      const mohanamScale = [523.25, 587.33, 659.25, 783.99, 880.0];
      let noteIndex = 0;

      const playGentleChime = () => {
        if (!this.audioCtx || !this.masterGain || !this.isPlaying) return;
        const t = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const env = this.audioCtx.createGain();

        const freq = mohanamScale[noteIndex % mohanamScale.length];
        noteIndex = (noteIndex + 2) % mohanamScale.length;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);

        env.gain.setValueAtTime(0.0001, t);
        env.gain.linearRampToValueAtTime(0.09, t + 0.18);
        env.gain.exponentialRampToValueAtTime(0.0001, t + 3.8);

        osc.connect(env);
        env.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 4.0);
      };

      window.setTimeout(playGentleChime, 450);
      this.chimeTimer = window.setInterval(playGentleChime, 4600);
      this.isPlaying = true;
      return true;
    } catch {
      return false;
    }
  }

  public stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;

    if (this.htmlAudio) {
      this.htmlAudio.pause();
      return;
    }

    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }

    if (this.audioCtx && this.masterGain) {
      const ctx = this.audioCtx;
      const now = ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore ramp errors on closed context
      }

      const oscsToStop = [...this.oscillators];
      this.oscillators = [];
      window.setTimeout(() => {
        oscsToStop.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Already stopped
          }
        });
      }, 500);
    }
  }

  public dispose() {
    this.stop();
    if (this.audioCtx && this.audioCtx.state !== 'closed') {
      void this.audioCtx.close();
      this.audioCtx = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      this.htmlAudio = null;
    }
  }
}

export const ambientAudio = new WeddingAmbientAudio();
