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

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].name != AGED_BRIE && this.items[i].name != BACKSTAGE_PASS) {
        if (this.items[i].quality > MIN_QUALITY) {
          if (this.items[i].name != SULFURAS) {
            this.items[i].quality = this.items[i].quality - QUALITY_STEP
          }
        }
      } else {
        if (this.items[i].quality < MAX_QUALITY) {
          this.items[i].quality = this.items[i].quality + QUALITY_STEP
          if (this.items[i].name == BACKSTAGE_PASS) {
            if (this.items[i].sellIn <= BACKSTAGE_DOUBLE_INCREASE_DAYS) {
              if (this.items[i].quality < MAX_QUALITY) {
                this.items[i].quality = this.items[i].quality + QUALITY_STEP
              }
            }
            if (this.items[i].sellIn <= BACKSTAGE_TRIPLE_INCREASE_DAYS) {
              if (this.items[i].quality < MAX_QUALITY) {
                this.items[i].quality = this.items[i].quality + QUALITY_STEP
              }
            }
          }
        }
      }
      if (this.items[i].name != SULFURAS) {
        this.items[i].sellIn = this.items[i].sellIn - DAY_STEP;
      }
      if (this.items[i].sellIn < EXPIRATION_THRESHOLD) {
        if (this.items[i].name != AGED_BRIE) {
          if (this.items[i].name != BACKSTAGE_PASS) {
            if (this.items[i].quality > MIN_QUALITY) {
              if (this.items[i].name != SULFURAS) {
                this.items[i].quality = this.items[i].quality - QUALITY_STEP
              }
            }
          } else {
            this.items[i].quality = MIN_QUALITY
          }
        } else {
          if (this.items[i].quality < MAX_QUALITY) {
            this.items[i].quality = this.items[i].quality + QUALITY_STEP
          }
        }
      }
    }

    return this.items;
  }
}
