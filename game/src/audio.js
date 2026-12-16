// Tiny WebAudio synth: every sound is generated, nothing is loaded.
// A soft marimba-like pluck for finds, a low thud for misses, a sparkle
// arpeggio for hints and a little fanfare when a postcard is finished.

export class SoundBox {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  tone(freq, { type = 'sine', dur = 0.18, gain = 0.16, delay = 0, slide = 0 } = {}) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t0 = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t0 + dur);
    amp.gain.setValueAtTime(0, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  find(streak = 1) {
    const base = 660 * Math.pow(1.059, Math.min(streak - 1, 8));
    this.tone(base, { type: 'triangle', dur: 0.22, gain: 0.2 });
    this.tone(base * 1.5, { type: 'sine', dur: 0.28, gain: 0.14, delay: 0.07 });
    this.tone(base * 2, { type: 'sine', dur: 0.34, gain: 0.09, delay: 0.14 });
  }

  miss() {
    this.tone(150, { type: 'square', dur: 0.16, gain: 0.07, slide: -60 });
    this.tone(98, { type: 'sine', dur: 0.22, gain: 0.14 });
  }

  hint() {
    [880, 1174, 1568].forEach((f, i) =>
      this.tone(f, { type: 'sine', dur: 0.3, gain: 0.1, delay: i * 0.09 }));
  }

  tick() {
    this.tone(1180, { type: 'sine', dur: 0.06, gain: 0.05 });
  }

  fanfare() {
    [523, 659, 784, 1046].forEach((f, i) =>
      this.tone(f, { type: 'triangle', dur: 0.42, gain: 0.16, delay: i * 0.13 }));
    this.tone(1318, { type: 'sine', dur: 0.7, gain: 0.12, delay: 0.55 });
  }

  gameOver() {
    [392, 330, 262].forEach((f, i) =>
      this.tone(f, { type: 'triangle', dur: 0.4, gain: 0.14, delay: i * 0.18 }));
  }
}
