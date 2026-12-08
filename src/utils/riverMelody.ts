// Zero-API Web Audio synthesizer playing a serene pentatonic river melody
// with soft bansuri/chime tones and gentle flowing water ambience.

class RiverMelodyEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private noteTimer: number | null = null;
  private isPlaying = false;
  private step = 0;

  // Peaceful pentatonic scale in D major / Bhupali raga (D4, E4, F#4, A4, B4, D5, E5, F#5)
  private readonly melodyNotes = [
    293.66, // D4
    329.63, // E4
    369.99, // F#4
    440.0,  // A4
    493.88, // B4
    587.33, // D5
    493.88, // B4
    440.0,  // A4
    369.99, // F#4
    440.0,  // A4
    329.63, // E4
    293.66, // D4
    440.0,  // A4
    587.33, // D5
    659.25, // E5
    587.33, // D5
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  public async start(): Promise<boolean> {
    if (this.isPlaying) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    this.masterGain = ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.masterGain.gain.exponentialRampToValueAtTime(0.28, ctx.currentTime + 1.4);
    this.masterGain.connect(ctx.destination);

    this.startRiverStreamBed(ctx, this.masterGain);

    this.isPlaying = true;
    this.scheduleNextNote();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.noteTimer !== null) {
      window.clearTimeout(this.noteTimer);
      this.noteTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore ramp errors
      }
    }

    if (this.noiseNode) {
      const nodeToStop = this.noiseNode;
      this.noiseNode = null;
      window.setTimeout(() => {
        try {
          nodeToStop.stop();
          nodeToStop.disconnect();
        } catch {
          // Already stopped
        }
      }, 480);
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  private startRiverStreamBed(ctx: AudioContext, destination: GainNode): void {
    // Soft filtered pink-ish noise simulating distant calm Narmada flow
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2) * 0.08;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.14;

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(destination);
    noise.start();
    this.noiseNode = noise;
  }

  private playWarmTone(freq: number, durationSec: number, volume: number): void {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    // Fundamental soft sine + gentle octave harmonic for sweet bell/flute timbre
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.14;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(volume, now + 0.18);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
  }

  private scheduleNextNote(): void {
    if (!this.isPlaying) return;

    const freq = this.melodyNotes[this.step % this.melodyNotes.length];
    this.playWarmTone(freq, 2.5, 0.22);

    // Every 4th note, add a soft warm D3 drone/pad chord root
    if (this.step % 4 === 0) {
      this.playWarmTone(146.83, 3.8, 0.1);
    }

    this.step += 1;
    const intervalMs = this.step % 4 === 0 ? 1550 : 1050;
    this.noteTimer = window.setTimeout(() => {
      this.scheduleNextNote();
    }, intervalMs);
  }
}

export const riverMelody = new RiverMelodyEngine();
