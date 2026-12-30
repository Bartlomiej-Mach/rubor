import { refillPrice } from '~/config/site';
import { formatPrice } from '~/utils/format';

export const parts = [
  {
    id: 'shade',
    name: 'The shade',
    description: `Clicks out. A refill is ${formatPrice(refillPrice)}.`,
  },
  { id: 'sleeve', name: 'The sleeve', description: 'Metal. Stays.' },
  { id: 'case', name: 'The case', description: 'Yours for keeps.' },
] as const;
