import {
  AGED_BRIE,
  BACKSTAGE_PASS,
  DAY_STEP,
  MIN_QUALITY,
  SULFURAS,
} from './constants';
import { Item } from './item';
import {
  decreaseConjuredQuality,
  decreaseQuality,
  increaseBackstagePassQuality,
  increaseQuality,
  isConjured,
  isExpired,
} from './quality';

export { Item } from './item';

export class GildedRose {
  readonly items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updateQualityBeforeSale(item);
      this.decreaseDaysRemaining(item);
      this.updateQualityAfterExpiration(item);
    }

    return this.items;
  }

  private updateQualityBeforeSale(item: Item): void {
    if (isConjured(item)) {
      decreaseConjuredQuality(item);
      return;
    }

    switch (item.name) {
      case AGED_BRIE:
        increaseQuality(item);
        break;
      case BACKSTAGE_PASS:
        increaseBackstagePassQuality(item);
        break;
      case SULFURAS:
        break;
      default:
        decreaseQuality(item);
    }
  }

  private decreaseDaysRemaining(item: Item): void {
    switch (item.name) {
      case SULFURAS:
        return;
      default:
        item.sellIn = item.sellIn - DAY_STEP;
    }
  }

  private updateQualityAfterExpiration(item: Item): void {
    if (!isExpired(item)) {
      return;
    }

    if (isConjured(item)) {
      decreaseConjuredQuality(item);
      return;
    }

    switch (item.name) {
      case AGED_BRIE:
        increaseQuality(item);
        break;
      case BACKSTAGE_PASS:
        item.quality = MIN_QUALITY;
        break;
      case SULFURAS:
        break;
      default:
        decreaseQuality(item);
    }
  }
}
