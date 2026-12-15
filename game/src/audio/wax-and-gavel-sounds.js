// Sounds made on the spot with Web Audio, no files: the soft thud of a wax seal,
// a dry scratch for a wrong click, a wooden gavel knock when the auction call rises,
// a clock tick for every second of the last call, a bell for a room exposed, and a
// low tone for a sale.

let ctx = null;
let muted = false;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.2, slideTo = null, delay = 0) {
  const a = audio();
  if (!a || muted) return;
  const t = a.currentTime + delay;
  const osc = a.createOscillator();
  const g = a.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noise(dur, gain = 0.15, filterFreq = 1200, delay = 0) {
  const a = audio();
  if (!a || muted) return;
  const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
  const data = buf.getChannelData(0);
  let seed = 7;
  for (let i = 0; i < data.length; i++) {
    seed = (seed * 16807) % 2147483647;
    data[i] = ((seed / 2147483647) * 2 - 1) * (1 - i / data.length);
  }
  const src = a.createBufferSource();
  src.buffer = buf;
  const f = a.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = filterFreq;
  const g = a.createGain();
  g.gain.value = gain;
  src.connect(f).connect(g).connect(a.destination);
  src.start(a.currentTime + delay);
}

export const sounds = {
  seal(bid) { tone(150, 0.18, 'sine', 0.35, 70); noise(0.08, 0.12, 900); tone(520 + bid * 60, 0.12, 'triangle', 0.08, null, 0.05); },
  bank() { [1320, 1760].forEach((f, i) => tone(f, 0.16, 'triangle', 0.09, null, i * 0.07)); noise(0.06, 0.08, 4000); },
  miss() { noise(0.14, 0.18, 2600); tone(110, 0.16, 'square', 0.05, 90); },
  gavel() { tone(220, 0.07, 'square', 0.12, 120); noise(0.05, 0.2, 700); tone(180, 0.07, 'square', 0.1, 110, 0.16); noise(0.05, 0.18, 700, 0.16); },
  tick(second) { tone(second % 2 ? 1800 : 1500, 0.035, 'square', 0.05); },
  exposed() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.5, 'triangle', 0.12, null, i * 0.11)); },
  sold() { tone(196, 0.9, 'sawtooth', 0.08, 98); },
  loupe() { tone(880, 0.15, 'sine', 0.08, 1320); },
  toggleMute() { muted = !muted; return muted; },
};
