/**
 * Tiny robot "chatter": a few soft, quick synth beeps generated with the Web Audio API.
 * No audio files. Only ever called from a click, so browsers allow it to play.
 */
const NOTES = [784, 880, 988, 1047, 1175, 1319]; // G5–E6, a bright pentatonic-ish set

export function playBoops() {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;

  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0.07; // quiet: a friendly chirp, not an alarm
  master.connect(ctx.destination);

  const count = 6;
  const step = 0.075;
  for (let i = 0; i < count; i++) {
    const t = ctx.currentTime + i * step;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = i % 2 ? 'triangle' : 'sine';
    const base = NOTES[Math.floor(Math.random() * NOTES.length)];
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * (Math.random() > 0.5 ? 1.12 : 0.9), t + step * 0.8);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(1, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + step * 0.9);
    osc.connect(env).connect(master);
    osc.start(t);
    osc.stop(t + step);
  }
  setTimeout(() => ctx.close(), (count * step + 0.3) * 1000);
}
