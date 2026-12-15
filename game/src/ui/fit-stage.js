// The gallery is laid out on a fixed 1280 x 800 stage; this scales it to fit the window,
// centred, keeping its proportions.

export function fitStage(stage) {
  const fit = () => {
    const k = Math.min(window.innerWidth / 1280, window.innerHeight / 800);
    stage.style.transform = `translate(-50%, -50%) scale(${k})`;
    stage.style.transformOrigin = '50% 50%';
  };
  window.addEventListener('resize', fit);
  fit();
}
