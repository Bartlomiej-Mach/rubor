export const finishes = [
  { id: 'matte', name: 'Matte', description: 'Dry touch, no shine.' },
  { id: 'satin', name: 'Satin', description: 'A soft light, like skin.' },
  { id: 'gloss', name: 'Gloss', description: 'Wet look, full mirror.' },
] as const;

export type Finish = (typeof finishes)[number]['id'];
