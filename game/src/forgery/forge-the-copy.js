// The forger at work: takes the master's object list and a painting's differences,
// and returns the forged object list with every trick applied. Each difference is
// one trick on one object: VANISH hides it or a part of it, PLANT adds a new object,
// RECOLOUR repaints it, SHIFT moves or resizes it, MIRROR flips it, RECOUNT changes
// how many of a repeated thing there are.

function clone(objects) {
  return objects.map((o) => ({ ...o }));
}

export function applyDifference(objects, diff) {
  if (diff.add) {
    const at = diff.after ? objects.findIndex((o) => o.id === diff.after) : objects.length - 1;
    objects.splice(at + 1, 0, { ...diff.add });
    return objects;
  }
  const target = objects.find((o) => o.id === diff.target);
  if (!target) throw new Error(`difference targets missing object "${diff.target}"`);
  if (diff.trick === 'VANISH' && !diff.patch) target.hidden = true;
  if (diff.patch) Object.assign(target, diff.patch);
  return objects;
}

/** The master: the painting's objects as they are, without anything only the forger planted. */
export function masterObjects(painting) {
  return clone(painting.objects);
}

/** The forgery with only the listed differences applied. */
export function forgeWith(painting, differences) {
  let objects = clone(painting.objects);
  for (const d of differences) objects = applyDifference(objects, d);
  return objects;
}

export function forgeAll(painting) {
  return forgeWith(painting, painting.differences);
}
