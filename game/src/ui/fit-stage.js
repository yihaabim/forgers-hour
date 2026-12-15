// The gallery is laid out on a fixed 1280 x 800 stage; this scales it to fit the window,
// centred, keeping its proportions. The stage is pinned at the top left and moved into
// place by the transform, so it never spills past the window: on phones and tablets a
// spill would widen the page and the scale would be worked out from the wrong width.

export function fitStage(stage) {
  const fit = () => {
    const w = document.documentElement.clientWidth || window.innerWidth;
    const h = document.documentElement.clientHeight || window.innerHeight;
    const k = Math.min(w / 1280, h / 800);
    const x = (w - 1280 * k) / 2;
    const y = (h - 800 * k) / 2;
    stage.style.transformOrigin = '0 0';
    stage.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
  };
  window.addEventListener('resize', fit);
  fit();
}
