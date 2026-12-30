const MAX_TOOLBAR_RATIO = 1.3;

function measure(height: string) {
  const probe = document.createElement('div');
  probe.style.cssText = `position: fixed; visibility: hidden; height: ${height}`;
  document.body.append(probe);
  const pixels = probe.getBoundingClientRect().height;
  probe.remove();
  return pixels;
}

function getHeightWithoutToolbar(height: number) {
  const { width, height: length } = window.screen;
  const isUpright = window.innerHeight > window.innerWidth;
  const screenHeight = isUpright ? Math.max(width, length) : Math.min(width, length);
  const isToolbar = screenHeight > height && screenHeight < height * MAX_TOOLBAR_RATIO;
  return isToolbar ? screenHeight : height;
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
    root.setProperty(
      '--lvh',
      `${(large > small ? large : getHeightWithoutToolbar(small)) / 100}px`,
    );
  };

  update();
  window.addEventListener('resize', update);
}
