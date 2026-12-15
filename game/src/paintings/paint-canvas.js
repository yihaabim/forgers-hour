// The painter: lays a painting's objects onto a canvas in order, each at its place,
// size and facing, then varnishes the canvas. The master and the forgery are both
// painted here from their own object lists.
//
// Depth: every standing object is painted on a layer of its own first, then laid
// down with a soft cast shadow falling away from the light (upper left), so jugs sit
// on the table and boats sit on the water. Skies, walls, ground, water and things in
// the air stay flat. A warm light then falls across the whole canvas.

import { MOTIFS } from './motif-library.js';
import { varnishCanvas, lightFall, impasto } from './canvas-finishing-coats.js';

import { CANVAS_W, CANVAS_H } from '../core/canvas-size.js';

export { CANVAS_W, CANVAS_H };

/** Motifs that cast no shadow: backdrops, flat surfaces, light sources and things in the air. */
const CASTS_NO_SHADOW = new Set([
  'umberWall', 'casement', 'table', 'linen',
  'duskSky', 'daySky', 'nightSky', 'sea', 'quay', 'meadow', 'mountains', 'path', 'rooftops', 'marketGround',
  'glasshouse', 'panes', 'tiledFloor',
  'sun', 'moon', 'cloud', 'star', 'smoke', 'lanternString',
  'townhouses', 'cobbles', 'puddle', 'flock', 'garland', 'flowerPatch',
  'gull', 'bird', 'moth', 'butterfly',
]);

const SHADOW = { colour: 'rgba(26,12,2,0.46)', blur: 9, dx: 5, dy: 4 };

export function paintObject(ctx, o) {
  if (o.hidden) return;
  const draw = MOTIFS[o.type];
  if (!draw) throw new Error(`no motif painter for "${o.type}"`);
  const s = o.s ?? 1;
  ctx.save();
  ctx.translate(o.x ?? 0, o.y ?? 0);
  if (o.rot) ctx.rotate(o.rot);
  ctx.scale(o.flip ? -s : s, s);
  draw(ctx, o);
  ctx.restore();
}

let layer = null;
function layerFor(w, h) {
  if (!layer) layer = document.createElement('canvas');
  if (layer.width !== w || layer.height !== h) { layer.width = w; layer.height = h; }
  return layer.getContext('2d');
}

/** Paint one standing object on its own layer, then set it down with its cast shadow. */
function paintWithShadow(ctx, o, ratio) {
  const w = ctx.canvas.width;
  const h = ctx.canvas.height;
  const lc = layerFor(w, h);
  lc.setTransform(1, 0, 0, 1, 0, 0);
  lc.clearRect(0, 0, w, h);
  lc.setTransform(ratio, 0, 0, ratio, 0, 0);
  paintObject(lc, o);
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.shadowColor = SHADOW.colour;
  ctx.shadowBlur = SHADOW.blur * ratio;
  ctx.shadowOffsetX = SHADOW.dx * ratio;
  ctx.shadowOffsetY = SHADOW.dy * ratio;
  ctx.drawImage(layer, 0, 0);
  ctx.restore();
}

/**
 * Paint a whole canvas at the given pixel ratio. With sketch set, the objects are
 * laid down without cast shadows or impasto: the same shapes in the same places,
 * fast enough to paint once per difference when the forged spots are measured.
 */
export function paintCanvas(canvas, painting, objects, ratio = 1, sketch = false) {
  canvas.width = Math.round(CANVAS_W * ratio);
  canvas.height = Math.round(CANVAS_H * ratio);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  for (const o of objects) {
    if (o.hidden) continue;
    if (sketch || CASTS_NO_SHADOW.has(o.type)) paintObject(ctx, o);
    else paintWithShadow(ctx, o, ratio);
  }
  lightFall(ctx, CANVAS_W, CANVAS_H, painting.light);
  if (!sketch) impasto(ctx, CANVAS_W, CANVAS_H, painting.id, ratio);
  varnishCanvas(ctx, CANVAS_W, CANVAS_H, painting.id);
  return ctx;
}
