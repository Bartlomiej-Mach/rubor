const MAX_BROWSER_UI_RATIO = 1.6;

function measure(height: string) {
  const probe = document.createElement('div');
  probe.style.cssText = `position: fixed; visibility: hidden; height: ${height}`;
  document.body.append(probe);
  const pixels = probe.getBoundingClientRect().height;
  probe.remove();
  return pixels;
}

function getScreenHeight(visibleHeight: number) {
  const { width, height } = window.screen;
  const isUpright = window.innerHeight > window.innerWidth;
  const screenHeight = isUpright ? Math.max(width, height) : Math.min(width, height);
  const isSplitView = screenHeight > visibleHeight * MAX_BROWSER_UI_RATIO;
  return isSplitView ? visibleHeight : Math.max(screenHeight, visibleHeight);
}

export function initViewport() {
  if (!window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  let width = 0;
  const update = () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;

    const small = measure('100svh');
    const large = measure('100lvh');
    const root = document.documentElement.style;
    root.setProperty('--svh', `${small / 100}px`);
    root.setProperty('--lvh', `${large / 100}px`);
    root.setProperty('--screen', `${getScreenHeight(large)}px`);
  };

  update();
  window.addEventListener('resize', update);
}
