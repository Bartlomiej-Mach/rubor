import { atom, computed } from 'nanostores';
import type { Finish } from '~/config/finishes';

interface BagItem {
  shadeId: string;
  finish: Finish;
  quantity: number;
}

const $bag = atom<BagItem[]>([]);

export const $bagCount = computed($bag, (items) =>
  items.reduce((total, { quantity }) => total + quantity, 0),
);

export function addToBag(shadeId: string, finish: Finish) {
  const items = $bag.get();
  const isAdded = (item: BagItem) => item.shadeId === shadeId && item.finish === finish;

  $bag.set(
    items.some(isAdded)
      ? items.map((item) => (isAdded(item) ? { ...item, quantity: item.quantity + 1 } : item))
      : [...items, { shadeId, finish, quantity: 1 }],
  );
}
