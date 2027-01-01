import { atom, computed } from 'nanostores';
import type { Finish } from '~/config/finishes';
import { lipstickPrice } from '~/config/site';

export interface BagItem {
  shadeId: string;
  finish: Finish;
  quantity: number;
}

const STORAGE_KEY = 'bag';

export const $bag = atom<BagItem[]>([]);

export const $isBagLoaded = atom(false);

export const $isBagOpen = atom(false);

export const $bagCount = computed($bag, (items) =>
  items.reduce((total, { quantity }) => total + quantity, 0),
);

export const $bagTotal = computed($bagCount, (count) => count * lipstickPrice);

function loadBag() {
  $bag.set(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]'));
  $isBagLoaded.set(true);
}

function saveBag(items: BagItem[]) {
  $bag.set(items);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function connectBag() {
  loadBag();
  window.addEventListener('pageshow', loadBag);
  window.addEventListener('storage', loadBag);
  return () => {
    window.removeEventListener('pageshow', loadBag);
    window.removeEventListener('storage', loadBag);
  };
}

export function setQuantity({ shadeId, finish }: BagItem, quantity: number) {
  saveBag(
    $bag
      .get()
      .map((item) =>
        item.shadeId === shadeId && item.finish === finish ? { ...item, quantity } : item,
      )
      .filter((item) => item.quantity > 0),
  );
}

export function addToBag(shadeId: string, finish: Finish) {
  const items = $bag.get();
  const added = items.find((item) => item.shadeId === shadeId && item.finish === finish);

  if (added) setQuantity(added, added.quantity + 1);
  else saveBag([...items, { shadeId, finish, quantity: 1 }]);
}

export const emptyBag = () => saveBag([]);
