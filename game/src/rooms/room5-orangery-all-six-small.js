// Room V — "The Orangery". The fine brush: the forger uses all six tricks, painted small.

export const THE_ORANGERY = {
  id: 'the-orangery',
  title: 'The Orangery',
  objects: [
    { id: 'glass', type: 'glasshouse' },
    { id: 'panes', type: 'panes' },
    { id: 'floor', type: 'tiledFloor', y0: 322 },
    { id: 'clock', type: 'wallClock', x: 504, y: 62, s: 1.35, hour: 10, minute: 10 },
    { id: 'fern', type: 'fern', x: 72, y: 40 },
    { id: 'cage', type: 'birdcage', x: 300, y: 60 },
    { id: 'canary', type: 'canary', x: 296, y: 121 },
    { id: 'tree-left', type: 'orangeTree', x: 110, y: 350, s: 1.15, tag: '#f2ead6' },
    { id: 'tree-right', type: 'orangeTree', x: 476, y: 352, s: 1.05, tag: '#f2ead6' },
    { id: 'fountain', type: 'fountain', x: 296, y: 372 },
    { id: 'bench', type: 'bench2', x: 400, y: 408 },
    { id: 'can', type: 'wateringCan', x: 190, y: 414 },
    { id: 'butterfly', type: 'butterfly', x: 380, y: 196 },
  ],
  differences: [
    { trick: 'RECOUNT', target: 'tree-left', patch: { count: 6 }, note: 'seven oranges became six' },
    { trick: 'MIRROR', target: 'canary', patch: { flip: true }, note: 'the canary turned its back' },
    { trick: 'SHIFT', target: 'can', patch: { x: 176 }, note: 'the watering can slid left' },
    { trick: 'SHIFT', target: 'clock', patch: { minute: 40 }, note: 'the clock\'s minute hand moved on' },
    { trick: 'RECOLOUR', target: 'butterfly', patch: { color: '#e08a2a' }, note: 'a blue butterfly turned orange' },
    { trick: 'RECOLOUR', target: 'tree-right', patch: { tag: '#e88a9a' }, note: 'a pot label turned pink' },
    { trick: 'VANISH', target: 'panes', patch: { missingBar: 216 }, note: 'a glazing bar is missing' },
    { trick: 'PLANT', add: { id: 'snail', type: 'snail', x: 520, y: 404 }, note: 'a snail crept onto the tiles' },
    { trick: 'RECOUNT', target: 'fern', patch: { count: 4 }, note: 'the fern has one frond fewer' },
    { trick: 'SHIFT', target: 'fountain', patch: { jet: 16 }, note: 'the fountain jet dropped lower' },
  ],
};
