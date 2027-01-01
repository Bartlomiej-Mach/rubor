export const site = {
  name: 'Rubor',
  headline: 'Eight shades. No small talk.',
  description:
    'Rubor makes one refillable lipstick in eight shades. The colour on the tube is the colour on your lips.',
  productDescription:
    'One refillable lipstick in eight shades and three finishes. €24, refills €14. The case is for keeps.',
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
