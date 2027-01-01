import gsap from 'gsap';
import modelUrl from '~/assets/models/rubor-lipstick.glb?url';
import { $lipstickStage } from '~/stores/lipstick';

const DOWNLOAD_SHARE = 60;
const STAGE_SHARE = { waiting: 0, engine: 30, drawn: 40 };
const SHOW_DELAY = 0.4;
const STEP_DURATION = 0.3;
const INTRO_COUNT_DURATION = 1.2;
const LONGEST_WAIT = 10_000;

const untilDrawn = () =>
  new Promise<void>((resolve) => {
    $lipstickStage.subscribe((stage) => {
      if (stage === 'drawn') resolve();
    });
  });

const longestWait = () => new Promise((resolve) => setTimeout(resolve, LONGEST_WAIT));

async function trackDownload(onProgress: (share: number) => void) {
  const { body } = await fetch(modelUrl);
  const reader = body!.getReader();
  let loaded = 0;

  for (let chunk = await reader.read(); !chunk.done; chunk = await reader.read()) {
    loaded += chunk.value.length;
    onProgress(loaded / import.meta.env.MODEL_SIZE);
  }
}

export async function waitForLipstick(counter: HTMLElement, isIntro: boolean) {
  const progress = { shown: 0 };
  let downloaded = 0;
  let isWaiting = true;

  const getDuration = (shown: number) =>
    isIntro
      ? Math.max(STEP_DURATION, ((shown - progress.shown) / 100) * INTRO_COUNT_DURATION)
      : STEP_DURATION;

  const countTo = (shown: number) =>
    gsap.to(progress, {
      shown,
      duration: getDuration(shown),
      ease: 'none',
      overwrite: true,
      onUpdate: () => {
        const percent = Math.round(progress.shown);
        counter.textContent = `${percent}%`;
        counter.ariaValueNow = `${percent}`;
      },
    });
  const update = () => countTo(downloaded * DOWNLOAD_SHARE + STAGE_SHARE[$lipstickStage.get()]);

  const appearance = gsap.to(counter, {
    opacity: 1,
    duration: 0.2,
    delay: isIntro ? 0 : SHOW_DELAY,
  });
  const stopStage = $lipstickStage.listen(update);
  void trackDownload((share) => {
    downloaded = share;
    if (isWaiting) update();
  });

  await Promise.race([untilDrawn(), longestWait()]);
  stopStage();
  isWaiting = false;

  if (!isIntro && appearance.progress() === 0) {
    appearance.kill();
    return;
  }
  await countTo(100);
  await gsap.to(counter, { opacity: 0, duration: 0.2, delay: 0.1, overwrite: true });
}
