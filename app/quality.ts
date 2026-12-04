import {
  BACKSTAGE_DOUBLE_INCREASE_DAYS,
  BACKSTAGE_TRIPLE_INCREASE_DAYS,
  CONJURED,
  CONJURED_DEGRADATION_MULTIPLIER,
  EXPIRATION_THRESHOLD,
  MAX_QUALITY,
  MIN_QUALITY,
  QUALITY_STEP,
} from './constants';
import { Item } from './item';

export function isExpired(item: Item): boolean {
  return item.sellIn < EXPIRATION_THRESHOLD;
}

export function isConjured(item: Item): boolean {
  return item.name.startsWith(CONJURED);
}

export function increaseQuality(item: Item): void {
  if (item.quality < MAX_QUALITY) {
    item.quality = item.quality + QUALITY_STEP;
  }
}

export function decreaseQuality(item: Item, steps = 1): void {
  if (item.quality > MIN_QUALITY) {
    item.quality = Math.max(MIN_QUALITY, item.quality - QUALITY_STEP * steps);
  }
}

export function decreaseConjuredQuality(item: Item): void {
  decreaseQuality(item, CONJURED_DEGRADATION_MULTIPLIER);
}

export function increaseBackstagePassQuality(item: Item): void {
  increaseQuality(item);

  if (item.sellIn <= BACKSTAGE_DOUBLE_INCREASE_DAYS) {
    increaseQuality(item);
  }

  if (item.sellIn <= BACKSTAGE_TRIPLE_INCREASE_DAYS) {
    increaseQuality(item);
  }
}
