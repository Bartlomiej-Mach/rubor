import { $productView, type ProductView } from '~/stores/product';

export const readShadeId = () => new URLSearchParams(window.location.search).get('shade');

export function followViews(gallery: HTMLElement) {
  const observer = new IntersectionObserver(
    (entries) =>
      entries
        .filter(({ isIntersecting }) => isIntersecting)
        .forEach(({ target }) =>
          $productView.set((target as HTMLElement).dataset.view as ProductView),
        ),
    { threshold: 0.51 },
  );
  gallery.querySelectorAll('[data-view]').forEach((slide) => observer.observe(slide));
  return () => observer.disconnect();
}
