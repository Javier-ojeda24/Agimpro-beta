import { describe, expect, it } from "vitest";
import { CATEGORIES, USMV_VALUE, isPayable, priceQ, formatQ, type Tier } from "./licenses";

const allTiers: { categoryId: string; tier: Tier }[] = CATEGORIES.flatMap((c) =>
  (c.tiers ?? []).map((tier) => ({ categoryId: c.id, tier })),
);

function tierPrice(categoryId: string, tierId: string): number {
  const found = allTiers.find((t) => t.categoryId === categoryId && t.tier.id === tierId);
  if (!found) throw new Error(`missing tier ${tierId}`);
  return priceQ(found.tier.usmv);
}

describe("license data", () => {
  it("has unique category and tier ids", () => {
    const categoryIds = CATEGORIES.map((c) => c.id);
    expect(new Set(categoryIds).size).toBe(categoryIds.length);
    const tierIds = allTiers.map((t) => t.tier.id);
    expect(new Set(tierIds).size).toBe(tierIds.length);
  });

  it("gives every category a way to be priced or quoted", () => {
    for (const c of CATEGORIES) {
      expect(Boolean(c.tiers?.length || c.rule || c.usd), c.id).toBe(true);
    }
  });

  it("uses the USMV value printed in the tarifario", () => {
    expect(USMV_VALUE).toBe(124.64);
  });

  // Amounts printed in the tarifario, to catch transcription mistakes.
  it.each([
    ["bares-videobares-cantinas", "b-25-bar", 1246.4],
    ["bares-videobares-cantinas", "b-99-can", 872.48],
    ["discotecas-barra-shows", "d-25-dis", 1121.76],
    ["discotecas-barra-shows", "d-500m-bs", 6232.0],
    ["salones-de-baile", "sb-25", 997.12],
    ["restaurantes", "r-101-con", 3739.2],
    ["salones-de-convenciones", "sc-1000", 1495.68],
    ["locales-comerciales", "l-25", 124.64],
    ["locales-comerciales", "l-5001", 3116.0],
    ["aeropuertos", "aero-1", 623.2],
    ["autobuses-turisticos", "bus-coaster", 373.92],
    ["discomoviles-karaokes", "dm-1", 1869.6],
  ])("%s / %s costs %d", (categoryId, tierId, expected) => {
    expect(tierPrice(categoryId, tierId)).toBe(expected);
  });

  it("marks rows with printed-price doubts as quote only", () => {
    const restaurant = allTiers.find((t) => t.tier.id === "r-25-sin")!.tier;
    expect(isPayable(restaurant)).toBe(false);
    const ok = allTiers.find((t) => t.tier.id === "b-25-bar")!.tier;
    expect(isPayable(ok)).toBe(true);
  });

  it("multiplies by quantity and formats quetzales", () => {
    expect(priceQ(5, 3)).toBe(1869.6);
    expect(formatQ(1246.4)).toBe("Q.1,246.40");
  });
});
