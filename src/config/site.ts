export const site = {
  name: 'Rubor',
  headline: 'Eight shades. No small talk.',
  description:
    'Rubor makes one refillable lipstick in eight shades. The colour on the tube is the colour on your lips.',
} as const;

export type Page = 'home' | 'product' | 'bag' | 'checkout';

export const author = 'Bartłomiej Mach';
export const sourceUrl = 'https://github.com/Bartlomiej-Mach/rubor';

export const lipstickPrice = 24;
export const refillPrice = 14;
