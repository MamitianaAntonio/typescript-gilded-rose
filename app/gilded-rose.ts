const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const BACKSTAGE_DOUBLE_INCREASE_DAYS = 10;
const BACKSTAGE_TRIPLE_INCREASE_DAYS = 5;
const EXPIRATION_THRESHOLD = 0;
const QUALITY_STEP = 1;
const DAY_STEP = 1;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

function isExpired(item: Item): boolean {
  return item.sellIn < EXPIRATION_THRESHOLD;
}

function increaseQuality(item: Item): void {
  if (item.quality < MAX_QUALITY) {
    item.quality = item.quality + QUALITY_STEP;
  }
}

function decreaseQuality(item: Item): void {
  if (item.quality > MIN_QUALITY) {
    item.quality = item.quality - QUALITY_STEP;
  }
}

function increaseBackstagePassQuality(item: Item): void {
  increaseQuality(item);

  if (item.sellIn <= BACKSTAGE_DOUBLE_INCREASE_DAYS) {
    increaseQuality(item);
  }

  if (item.sellIn <= BACKSTAGE_TRIPLE_INCREASE_DAYS) {
    increaseQuality(item);
  }
}

export class GildedRose {
  items: Array<Item>;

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
