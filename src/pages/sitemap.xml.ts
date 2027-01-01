import type { APIRoute } from 'astro';
import { paths } from '~/config/site';

export const GET: APIRoute = ({ site }) => {
  const urls = [paths.home, paths.product]
    .map((path) => `<url><loc>${new URL(path, site)}</loc></url>`)
    .join('');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
  );
};
