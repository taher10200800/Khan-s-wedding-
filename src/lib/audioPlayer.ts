// Royalty-free gentle ambient harp arpeggio fallback via Web Audio API,
// with automatic support for a custom licensed audio file URL from invitationConfig.

class InvitationAudioController {
  private audioElement: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private noteIndex = 0;
  private isPlayingState = false;
  private customUrl = '';

  // Gentle romantic F-major 9th / D-minor 7th harp progression (Hz)
  private readonly melodyNotes = [
    349.23, // F4
    440.0,  // A4
    523.25, // C5
    659.25, // E5
    523.25, // C5
    440.0,  // A4
    293.66, // D4
    349.23, // F4
    440.0,  // A4
    523.25, // C5
    440.0,  // A4
    349.23, // F4
    233.08, // Bb3
    293.66, // D4
    349.23, // F4
    440.0,  // A4
    523.25, // C5
    440.0,  // A4
    261.63, // C4
    329.63, // E4
    392.0,  // G4
    523.25, // C5
    392.0,  // G4
    329.63, // E4
  ];

  public configure(customAudioUrl: string) {
    this.customUrl = customAudioUrl.trim();
  }

  public isPlaying(): boolean {
    return this.isPlayingState;
  }

  private playSynthPluck(freq: number) {
    if (!this.audioCtx || !this.masterGain || this.audioCtx.state !== 'running') {
      return;
    }

    const now = this.audioCtx.currentTime;
    const osc = this.audioCtx.createOscillator();
    const harmonic = this.audioCtx.createOscillator();
    const filter = this.audioCtx.createBiquadFilter();
    const noteGain = this.audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 2.4);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(0.09, now + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.8);

    const harmonicGain = this.audioCtx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, now);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.9);
    harmonic.stop(now + 2.9);
  }

  public async play(): Promise<boolean> {
    if (this.isPlayingState) return true;

    if (this.customUrl) {
      try {
        if (!this.audioElement) {
          this.audioElement = new Audio(this.customUrl);
          this.audioElement.loop = true;
          this.audioElement.volume = 0.45;
        }
        await this.audioElement.play();
        this.isPlayingState = true;
        return true;
      } catch {
        // Fall back to synthesized ambient melody if custom file is unavailable or blocked
      }
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.audioCtx) {
        this.audioCtx = new AudioCtx();
        this.masterGain = this.audioCtx.createGain();
        this.masterGain.gain.setValueAtTime(0.65, this.audioCtx.currentTime);
        this.masterGain.connect(this.audioCtx.destination);
      }

      if (this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }

      this.isPlayingState = true;
      this.playSynthPluck(this.melodyNotes[this.noteIndex % this.melodyNotes.length]);
      this.noteIndex += 1;

      if (this.schedulerId !== null) {
        window.clearInterval(this.schedulerId);
      }

      this.schedulerId = window.setInterval(() => {
        if (!this.isPlayingState) return;
        this.playSynthPluck(this.melodyNotes[this.noteIndex % this.melodyNotes.length]);
        this.noteIndex += 1;
      }, 680);

      return true;
    } catch {
      this.isPlayingState = false;
      return false;
    }
  }

  public pause(): void {
    this.isPlayingState = false;
    if (this.audioElement) {
      this.audioElement.pause();
    }
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.audioCtx && this.audioCtx.state === 'running') {
      void this.audioCtx.suspend();
    }
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlayingState) {
      this.pause();
      return false;
    }
    return this.play();
  }
}

export const invitationAudio = new InvitationAudioController();
