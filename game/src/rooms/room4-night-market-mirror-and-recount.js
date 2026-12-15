// Room IV — "Lantern Row Night Market". The forger learns MIRROR (a thing faces the
// other way) and RECOUNT (one too few of a repeated thing).

export const LANTERN_ROW_NIGHT_MARKET = {
  id: 'lantern-row-night-market',
  title: 'Lantern Row Night Market',
  // Lantern light: warmer and kinder in the shadows than daylight, so the night still reads.
  light: { warm: 'rgba(255,214,140,0.8)', shadow: 'rgba(40,20,10,0.25)', glowY: 270, glow: 'rgba(255,170,90,0.32)' },
  objects: [
    { id: 'night', type: 'nightSky', horizon: 260, stars: 46 },
    { id: 'moon', type: 'moon', x: 500, y: 52, s: 1.1 },
    { id: 'roofs', type: 'rooftops' },
    { id: 'ground', type: 'marketGround', y0: 318 },
    { id: 'stall-1', type: 'stall', x: 14, y: 330, w: 170, stripes: 7, color: '#b8392e' },
    { id: 'stall-2', type: 'stall', x: 200, y: 330, w: 170, stripes: 7, color: '#2f6a6a' },
    { id: 'stall-3', type: 'stall', x: 386, y: 330, w: 176, stripes: 7, color: '#c08a2a', color2: '#5a2a4a' },
    { id: 'fish', type: 'fishLine', x: 40, y: 212 },
    { id: 'crate-1', type: 'appleCrate', x: 70, y: 284 },
    { id: 'crate-2', type: 'appleCrate', x: 140, y: 284, color: '#8aa83a' },
    { id: 'teapot', type: 'teapot', x: 262, y: 284 },
    { id: 'tea-sign', type: 'hangingSign', x: 330, y: 238, text: 'TEA' },
    { id: 'plum-sign', type: 'hangingSign', x: 474, y: 238, text: 'PLUMS', color: '#d9c8e8' },
    { id: 'plums', type: 'appleCrate', x: 450, y: 284, color: '#5a2a5a', count: 6 },
    { id: 'lanterns', type: 'lanternString', x: 28, y: 84, span: 520 },
    { id: 'shopper-1', type: 'shopper', x: 120, y: 410, color: '#3a2c4a', hat: '#7a2a22' },
    { id: 'shopper-2', type: 'shopper', x: 300, y: 418, color: '#2c4a50', basket: true },
    { id: 'shopper-3', type: 'shopper', x: 360, y: 404, s: 0.9, color: '#5a3a2a' },
    { id: 'bicycle', type: 'bicycle', x: 210, y: 424 },
    { id: 'cat', type: 'cat', x: 506, y: 400, color: '#c27a3a' },
    { id: 'step', type: 'crate', x: 506, y: 418, count: 1, color: '#6a4a30' },
  ],
  differences: [
    { trick: 'MIRROR', target: 'cat', patch: { flip: true }, note: 'the cat turned to face the other way' },
    { trick: 'MIRROR', target: 'bicycle', patch: { flip: true }, note: 'the bicycle points the other way' },
    { trick: 'MIRROR', target: 'teapot', patch: { flip: true }, note: 'the teapot spout swapped sides' },
    { trick: 'RECOUNT', target: 'lanterns', patch: { count: 6 }, note: 'seven lanterns became six' },
    { trick: 'RECOUNT', target: 'crate-1', patch: { count: 5 }, note: 'one red apple is missing from six' },
    { trick: 'RECOUNT', target: 'fish', patch: { count: 3 }, note: 'four hanging fish became three' },
    { trick: 'RECOUNT', target: 'stall-2', patch: { stripes: 6 }, note: 'the teal awning lost a stripe' },
    { trick: 'SHIFT', target: 'shopper-3', patch: { x: 384 }, note: 'a shopper stepped right' },
    { trick: 'RECOLOUR', target: 'shopper-1', patch: { hat: '#2a5a3a' }, note: 'a red hat turned green' },
    { trick: 'PLANT', add: { id: 'moth', type: 'moth', x: 470, y: 132 }, note: 'a moth found the lanterns' },
  ],
};
