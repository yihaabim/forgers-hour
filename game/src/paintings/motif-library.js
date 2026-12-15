// Every motif painter by name, gathered from the per-painting motif files.

import { BACKDROPS } from './motifs-backdrops.js';
import { STILL_LIFE_MOTIFS } from './motifs-still-life.js';
import { HARBOUR_MOTIFS } from './motifs-harbour.js';
import { ALPINE_MOTIFS } from './motifs-alpine.js';
import { MARKET_MOTIFS } from './motifs-market.js';
import { ORANGERY_MOTIFS } from './motifs-orangery.js';
import { DENSE_FILL_MOTIFS } from './motifs-dense-fill.js';

export const MOTIFS = {
  ...BACKDROPS,
  ...STILL_LIFE_MOTIFS,
  ...HARBOUR_MOTIFS,
  ...ALPINE_MOTIFS,
  ...MARKET_MOTIFS,
  ...ORANGERY_MOTIFS,
  ...DENSE_FILL_MOTIFS,
};
