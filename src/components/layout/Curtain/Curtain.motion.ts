import gsap from 'gsap';
import { prefersReducedMotion } from '~/scripts/motion';
import { $isCurtainClosed } from '~/stores/curtain';
import { hideLogo, untilLogoRises } from './Curtain.intro';
import { waitForLipstick } from './Curtain.loader';

const OPEN = 'inset(0px 0px 0px 0px)';
const LIFTED = 'inset(0px 0px 100% 0px)';
const COVER = { duration: 0.6, ease: 'power3.inOut' };
const REVEAL = { duration: 0.8, ease: 'power3.inOut' };

const root = document.documentElement;

const nextFrame = () => new Promise(requestAnimationFrame);

function getInset(sheet: HTMLElement, element: Element) {
  const frame = sheet.getBoundingClientRect();
  const { left, top, right, bottom } = element.getBoundingClientRect();
  const edge = bottom + parseFloat(getComputedStyle(element).marginBottom);
  const sides = [top, frame.width - right, frame.height - edge, left];
  return `inset(${sides.map((side) => `${Math.max(0, side)}px`).join(' ')})`;
}

const opensOnLipstick = () =>
  document.querySelector('[data-lipstick="true"]') && window.location.hash === '';

async function waitForPage() {
  while (document.querySelector('astro-island[ssr]:not([client="only"])')) await nextFrame();
  await nextFrame();
  await nextFrame();
}

function reveal(sheet: HTMLElement) {
  const area = document.querySelector('[data-shade-area]');
  root.dataset.curtain = 'opening';

  gsap
    .timeline({
      onComplete: () => {
        delete root.dataset.curtain;
        sheet.hidePopover();
        gsap.set(sheet, { clearProps: 'all' });
      },
    })
    .fromTo(
      sheet,
      { clipPath: OPEN },
      { clipPath: area ? getInset(sheet, area) : LIFTED, ...REVEAL },
    )
    .call(() => $isCurtainClosed.set(false), undefined, '-=0.3')
    .to(sheet, { opacity: 0, duration: 0.25 });
}

function getColors(link: HTMLAnchorElement) {
  const style = getComputedStyle(link);
  const color = style.getPropertyValue('--shade-base').trim();
  const paper = style.getPropertyValue('--shade-paper').trim();
  return { color, paper };
}

const passColors = ({ color, paper }: ReturnType<typeof getColors>) => {
  sessionStorage.curtain = `${color} ${paper}`;
};

function cover(sheet: HTMLElement, link: HTMLAnchorElement) {
  const colors = getColors(link);
  const origin = link.closest('dialog') ?? document.querySelector('[data-shade-source]') ?? link;

  root.style.setProperty('--curtain', colors.color);
  root.dataset.curtain = '';
  sheet.showPopover();
  gsap.from(sheet, { opacity: 0, duration: 0.2 });
  gsap.fromTo(
    sheet,
    { clipPath: getInset(sheet, origin) },
    {
      clipPath: OPEN,
      ...COVER,
      onComplete: () => {
        passColors(colors);
        window.location.assign(link.href);
      },
    },
  );
}

const leavesPage = ({ origin, pathname }: HTMLAnchorElement) =>
  origin === window.location.origin && pathname !== window.location.pathname;

export function connectCurtain(sheet: HTMLElement, counter: HTMLElement, logo: HTMLElement) {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element).closest('a');
    const opensElsewhere = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    if (
      event.defaultPrevented ||
      !link ||
      opensElsewhere ||
      !leavesPage(link) ||
      prefersReducedMotion()
    )
      return;
    if (root.dataset.curtain === 'opening') {
      passColors(getColors(link));
      return;
    }
    event.preventDefault();
    if (!('curtain' in root.dataset)) cover(sheet, link);
  });

  window.addEventListener('pageshow', async ({ persisted }) => {
    if (!('curtain' in root.dataset)) return;
    const isIntro = root.dataset.curtain === 'intro';
    if (!persisted) await waitForPage();
    if (!persisted && opensOnLipstick()) await waitForLipstick(counter, isIntro);
    if (isIntro) {
      await untilLogoRises(logo);
      await hideLogo(logo);
    }
    reveal(sheet);
  });
}
