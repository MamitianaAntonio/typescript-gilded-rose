import { AGED_BRIE, BACKSTAGE_PASS, CONJURED, SULFURAS } from "@/constants";
import { Item, GildedRose } from "@/gilded-rose";

function updateItem(
  name: string,
  sellIn: number,
  quality: number,
  days = 1,
): Item {
  const item = new Item(name, sellIn, quality);
  const gildedRose = new GildedRose([item]);

  for (let day = 0; day < days; day++) {
    gildedRose.updateQuality();
  }

  return item;
}

describe("Gilded Rose specifications", () => {
  describe("Standard items", () => {
    it("loses 1 quality per day before expiration", () => {
      const item = updateItem("foo", 2, 10);

      expect(item.sellIn).toBe(1);
      expect(item.quality).toBe(9);
    });

    it("loses 2 quality per day after expiration", () => {
      const item = updateItem("foo", 1, 10, 2);

      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(7);
    });

    it("never lets quality become negative", () => {
      const item = updateItem("foo", 1, 0, 3);

      expect(item.quality).toBe(0);
    });
  });

  describe("Aged Brie", () => {
    it("increases quality as time passes", () => {
      const item = updateItem(AGED_BRIE, 2, 10);

      expect(item.sellIn).toBe(1);
      expect(item.quality).toBe(11);
    });

    it("increases quality twice as fast after expiration", () => {
      const item = updateItem(AGED_BRIE, 1, 10, 2);

      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(13);
    });

    it("never exceeds 50 quality", () => {
      const item = updateItem(AGED_BRIE, 2, 49, 2);

      expect(item.quality).toBe(50);
    });
  });

  describe("Sulfuras", () => {
    it("never expires and keeps its quality", () => {
      const item = updateItem(SULFURAS, 5, 80, 10);

      expect(item.sellIn).toBe(5);
      expect(item.quality).toBe(80);
    });

    it("stays unchanged even with a negative sellIn", () => {
      const item = updateItem(SULFURAS, -1, 80);

      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(80);
    });
  });

  describe("Backstage passes", () => {
    it("increases by 1 when more than 10 days remain", () => {
      const item = updateItem(BACKSTAGE_PASS, 11, 20);

      expect(item.sellIn).toBe(10);
      expect(item.quality).toBe(21);
    });

    it("increases by 2 when 10 days or fewer remain", () => {
      const item = updateItem(BACKSTAGE_PASS, 10, 20);

      expect(item.sellIn).toBe(9);
      expect(item.quality).toBe(22);
    });

    it("increases by 3 when 5 days or fewer remain", () => {
      const item = updateItem(BACKSTAGE_PASS, 5, 20);

      expect(item.sellIn).toBe(4);
      expect(item.quality).toBe(23);
    });

    it("drops to zero after the concert", () => {
      const item = updateItem(BACKSTAGE_PASS, 0, 20);

      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(0);
    });

    it("never exceeds 50 quality", () => {
      const item = updateItem(BACKSTAGE_PASS, 5, 49);

      expect(item.quality).toBe(50);
    });
  });

  describe("Conjured items", () => {
    it("loses 2 quality per day before expiration", () => {
      const item = updateItem(`${CONJURED} Mana Cake`, 2, 10);

      expect(item.sellIn).toBe(1);
      expect(item.quality).toBe(8);
    });

    it("loses 4 quality per day once expired", () => {
      const item = updateItem(`${CONJURED} Mana Cake`, 0, 10);

      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(6);
    });

    it("never lets quality become negative", () => {
      const item = updateItem(`${CONJURED} Mana Cake`, 2, 1);

      expect(item.quality).toBe(0);
    });
  });
});
