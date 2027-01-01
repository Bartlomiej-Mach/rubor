export const site = {
  name: 'Rubor',
  headline: 'Eight shades. No small talk.',
  searchTitle: 'Refillable lipstick in eight shades',
  description:
    'Rubor is a refillable lipstick in eight shades and three finishes. The colour on the tube is the colour on your lips.',
  productDescription:
    'Choose from eight shades in matte, satin or gloss. One refillable lipstick for €24, refills for €14, and a case made to keep.',
  imageAlt: 'The Rubor logo next to an open red lipstick',
} as const;

export type Page = 'home' | 'product' | 'bag' | 'checkout';

export const paths: Record<Page, string> = {
  home: '/',
  product: '/lipstick',
  bag: '/bag',
  checkout: '/checkout',
};

export const author = 'Bartłomiej Mach';
export const sourceUrl = 'https://github.com/Bartlomiej-Mach/rubor';

export const lipstickPrice = 24;
export const refillPrice = 14;
