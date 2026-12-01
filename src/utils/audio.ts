// Web Audio API Synthesizer for Retro Sound Effects

class SoundManager {
  private ctx: AudioContext | null = null;
  private currentHum: OscillatorNode | null = null;
  private currentHumGain: GainNode | null = null;
  private muted: boolean = false;

  private initCtx() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMute(isMuted: boolean) {
    this.muted = isMuted;
    if (isMuted) {
      this.stopHum();
    } else if (this.currentHum) {
      // Re-initialize hum volume if unmuted
      if (this.currentHumGain) {
        this.currentHumGain.gain.setValueAtTime(0.015, this.ctx?.currentTime || 0);
      }
    }
  }

  playClick() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.1);

      gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) {
      console.warn('Audio click failed', e);
    }
  }

  playSwitch() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      // Click sound using dual oscillators (low pop and high transient)
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      const gain2 = this.ctx.createGain();

      osc1.frequency.setValueAtTime(120, this.ctx.currentTime);
      gain1.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain1.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);

      osc2.frequency.setValueAtTime(2500, this.ctx.currentTime);
      gain2.gain.setValueAtTime(0.05, this.ctx.currentTime);
      gain2.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);

      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);

      osc1.start();
      osc2.start();

      osc1.stop(this.ctx.currentTime + 0.05);
      osc2.stop(this.ctx.currentTime + 0.05);
    } catch (e) {
      console.warn('Audio switch failed', e);
    }
  }

  playSuccess() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const t = this.ctx.currentTime;
      // Synthesize a retro 3-note ascending arpeggio
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t + idx * 0.08);

        gain.gain.setValueAtTime(0, t);
        gain.gain.linearRampToValueAtTime(0.1, t + idx * 0.08 + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.08 + 0.2);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(t + idx * 0.08);
        osc.stop(t + idx * 0.08 + 0.25);
      });
    } catch (e) {
      console.warn('Audio success failed', e);
    }
  }

  playError() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, this.ctx.currentTime);
      osc.frequency.setValueAtTime(120, this.ctx.currentTime + 0.15);

      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.3);
    } catch (e) {
      console.warn('Audio error failed', e);
    }
  }

  startHum() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      if (this.currentHum) return;

      // Standard AC line hum is around 50Hz/60Hz, with heavy odd harmonics (150Hz, 250Hz, etc)
      const osc = this.ctx.createOscillator();
      const harmonic1 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(60, this.ctx.currentTime);

      harmonic1.type = 'triangle';
      harmonic1.frequency.setValueAtTime(180, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.015, this.ctx.currentTime);

      osc.connect(gain);
      harmonic1.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      harmonic1.start();

      this.currentHum = osc;
      this.currentHumGain = gain;
    } catch (e) {
      console.warn('Audio hum failed', e);
    }
  }

  stopHum() {
    if (this.currentHum) {
      try {
        this.currentHum.stop();
      } catch (e) {}
      this.currentHum = null;
    }
    if (this.currentHumGain) {
      this.currentHumGain.disconnect();
      this.currentHumGain = null;
    }
  }
}

export const sound = new SoundManager();
