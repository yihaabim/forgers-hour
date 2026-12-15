// Colour mixing for oil-paint strokes: shade a pigment lighter or darker,
// and blend two pigments, all on #rrggbb strings.

function parse(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function toHex(rgb) {
  return '#' + rgb.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}

/** amount in -1..1: negative darkens toward black, positive lightens toward white. */
export function shade(hex, amount) {
  const rgb = parse(hex);
  const target = amount < 0 ? 0 : 255;
  const k = Math.abs(amount);
  return toHex(rgb.map((v) => v + (target - v) * k));
}

export function blend(a, b, t) {
  const x = parse(a);
  const y = parse(b);
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
}

export function withAlpha(hex, alpha) {
  const [r, g, b] = parse(hex);
  return `rgba(${r},${g},${b},${alpha})`;
}
