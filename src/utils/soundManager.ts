/**
 * Sound Manager
 *
 * Centralized audio management with synthesized sounds to avoid external assets.
 * All sounds are generated using Web Audio API oscillators for a lightweight,
 * self-contained solution that matches the "Modern Ecological Architect" aesthetic.
 *
 * Sounds should be subtle, warm, and non-intrusive - like drafting tools.
 */

const STORAGE_KEY = 'tiny-homes-sound-muted';

// Sound type categories for volume control
export type SoundType = 'ui' | 'placement' | 'achievement' | 'challenge' | 'budget';

// Individual sound identifiers
export type SoundName =
  | 'click'
  | 'hover'
  | 'close'
  | 'placeFurniture'
  | 'placeWall'
  | 'removeItem'
  | 'achievementUnlock'
  | 'levelUp'
  | 'xpGain'
  | 'challengeComplete'
  | 'challengeFail'
  | 'budgetWarning'
  | 'budgetOver';

interface SoundConfig {
  type: SoundType;
  volume: number; // 0-1, multiplied by master volume
  pitch: number; // Frequency multiplier
  duration: number; // In seconds
}

// Sound definitions with ecological/architectural aesthetic
// Using wooden, paper, and subtle click-like sounds
const SOUND_DEFINITIONS: Record<SoundName, SoundConfig> = {
  // UI sounds - subtle, like paper or light clicks
  click: { type: 'ui', volume: 0.15, pitch: 1.0, duration: 0.05 },
  hover: { type: 'ui', volume: 0.03, pitch: 1.2, duration: 0.02 },
  close: { type: 'ui', volume: 0.2, pitch: 0.8, duration: 0.1 },

  // Placement sounds - satisfying but gentle
  placeFurniture: { type: 'placement', volume: 0.25, pitch: 0.7, duration: 0.15 },
  placeWall: { type: 'placement', volume: 0.2, pitch: 0.9, duration: 0.1 },
  removeItem: { type: 'placement', volume: 0.15, pitch: 0.6, duration: 0.12 },

  // Achievement sounds - warm, celebratory but not gamey
  achievementUnlock: { type: 'achievement', volume: 0.3, pitch: 1.0, duration: 0.4 },
  levelUp: { type: 'achievement', volume: 0.35, pitch: 1.2, duration: 0.5 },
  xpGain: { type: 'achievement', volume: 0.1, pitch: 1.5, duration: 0.08 },

  // Challenge sounds
  challengeComplete: { type: 'challenge', volume: 0.3, pitch: 1.0, duration: 0.35 },
  challengeFail: { type: 'challenge', volume: 0.2, pitch: 0.5, duration: 0.25 },

  // Budget sounds
  budgetWarning: { type: 'budget', volume: 0.15, pitch: 0.8, duration: 0.15 },
  budgetOver: { type: 'budget', volume: 0.2, pitch: 0.4, duration: 0.2 },
};

// Volume multipliers per category
const VOLUME_OVERRIDES: Record<SoundType, number> = {
  ui: 1.0,
  placement: 1.0,
  achievement: 1.0,
  challenge: 1.0,
  budget: 0.8, // Budget sounds are slightly quieter
};

class SoundManagerClass {
  private context: AudioContext | null = null;
  private isMuted: boolean = false;
  private masterVolume: number = 0.5;

  constructor() {
    // Load mute state from localStorage
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      this.isMuted = stored === 'true';
    } catch {
      this.isMuted = false;
    }
  }

  /**
   * Initialize the Audio Context (must be called after user interaction)
   */
  private ensureContext(): AudioContext | null {
    if (this.isMuted) return null;

    if (!this.context) {
      try {
        this.context = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch {
        console.warn('Web Audio API not supported');
        return null;
      }
    }

    // Resume context if suspended (common with browser autoplay policies)
    if (this.context.state === 'suspended') {
      this.context.resume().catch(() => {
        // Silently fail if we can't resume
      });
    }

    return this.context;
  }

  /**
   * Generate a warm, wood-like click sound using synthesized audio
   */
  private playClickSound(frequency: number, duration: number, volume: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const actualVolume = volume * this.masterVolume;

      // Main oscillator - the "click"
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      // Use triangle for a softer, more organic sound
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(frequency, now);

      // Quick decay for percussive feel
      gain.gain.setValueAtTime(actualVolume, now);
      gain.gain.setTargetAtTime(0.001, now, duration * 0.5);

      osc.start(now);
      osc.stop(now + duration);

      // Add a subtle second harmonic for warmth
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();

      osc2.connect(gain2);
      gain2.connect(ctx.destination);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(frequency * 2, now);

      gain2.gain.setValueAtTime(actualVolume * 0.3, now);
      gain2.gain.setTargetAtTime(0.001, now, duration * 0.3);

      osc2.start(now);
      osc2.stop(now + duration);
    } catch {
      // Silently fail on audio errors
    }
  }

  /**
   * Generate a chime/achievement sound
   */
  private playChime(baseFreq: number, duration: number, volume: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const actualVolume = volume * this.masterVolume;

      // Play a pleasant ascending arpeggio
      const notes = [1, 1.25, 1.5, 2]; // Major chord ratios
      const noteDuration = duration / notes.length;

      notes.forEach((ratio, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq * ratio, now + index * noteDuration * 0.8);

        const noteStart = now + index * noteDuration * 0.8;
        gain.gain.setValueAtTime(0, noteStart);
        gain.gain.linearRampToValueAtTime(actualVolume * 0.4, noteStart + 0.01);
        gain.gain.setTargetAtTime(0.001, noteStart + 0.01, noteDuration * 0.4);

        osc.start(noteStart);
        osc.stop(noteStart + noteDuration);
      });
    } catch {
      // Silently fail
    }
  }

  /**
   * Generate a warning/over budget sound
   */
  private playWarning(frequency: number, duration: number, volume: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const actualVolume = volume * this.masterVolume;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      // Use sawtooth for a slightly harsher warning sound
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(frequency, now);

      gain.gain.setValueAtTime(actualVolume, now);
      gain.gain.setTargetAtTime(0.001, now, duration * 0.3);

      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Silently fail
    }
  }

  /**
   * Play a sound by name
   */
  play(soundName: SoundName): void {
    if (this.isMuted) return;

    const config = SOUND_DEFINITIONS[soundName];
    if (!config) return;

    const categoryVolume = VOLUME_OVERRIDES[config.type] || 1;
    const finalVolume = config.volume * categoryVolume;
    const baseFreq = 440 * config.pitch; // A4 is 440Hz

    switch (config.type) {
      case 'ui':
      case 'placement':
        this.playClickSound(baseFreq, config.duration, finalVolume);
        break;
      case 'achievement':
        this.playChime(baseFreq, config.duration, finalVolume);
        break;
      case 'challenge':
        if (soundName === 'challengeFail') {
          this.playWarning(baseFreq * 0.6, config.duration, finalVolume);
        } else {
          this.playChime(baseFreq * 1.2, config.duration, finalVolume);
        }
        break;
      case 'budget':
        this.playWarning(baseFreq * 0.8, config.duration, finalVolume);
        break;
    }
  }

  /**
   * Toggle mute state
   */
  toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem(STORAGE_KEY, String(this.isMuted));
    } catch {
      // Silently fail storage errors
    }
    return this.isMuted;
  }

  /**
   * Set mute state explicitly
   */
  setMuted(muted: boolean): void {
    this.isMuted = muted;
    try {
      localStorage.setItem(STORAGE_KEY, String(this.isMuted));
    } catch {
      // Silently fail storage errors
    }
  }

  /**
   * Check if sounds are muted
   */
  isSoundMuted(): boolean {
    return this.isMuted;
  }

  /**
   * Set master volume (0-1)
   */
  setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume));
  }

  /**
   * Get current master volume
   */
  getMasterVolume(): number {
    return this.masterVolume;
  }

  /**
   * Set volume multiplier for a specific sound category
   */
  setCategoryVolume(category: SoundType, volume: number): void {
    VOLUME_OVERRIDES[category] = Math.max(0, Math.min(1, volume));
  }

  /**
   * Get the default sound definitions for UI display
   */
  getSoundDefinitions(): typeof SOUND_DEFINITIONS {
    return SOUND_DEFINITIONS;
  }
}

// Singleton instance
export const soundManager = new SoundManagerClass();

// Convenience function for direct sound playback
export function playSound(soundName: SoundName): void {
  soundManager.play(soundName);
}

// Type guard for sound names
export function isValidSoundName(name: string): name is SoundName {
  return name in SOUND_DEFINITIONS;
}
