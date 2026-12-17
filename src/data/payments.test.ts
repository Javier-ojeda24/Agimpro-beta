import { afterEach, describe, expect, it } from "vitest";
import { getCategory } from "./licenses";
import { WOO_PRODUCTS, licenseAction } from "./payments";

const TEMPLATE = "https://admin.example.org/?add-to-cart={productId}&quantity={quantity}";

describe("licenseAction", () => {
  afterEach(() => {
    for (const k of Object.keys(WOO_PRODUCTS)) delete WOO_PRODUCTS[k];
  });

  it("asks for a quote while no WooCommerce product is configured", () => {
    const category = getCategory("bares-videobares-cantinas")!;
    const action = licenseAction(category, category.tiers![0], 1, TEMPLATE);
    expect(action.kind).toBe("quote");
    expect(action.href).toContain("/contacto?asunto=");
    expect(decodeURIComponent(action.href)).toContain("Bares, videobares y cantinas");
  });

  it("links to the checkout when the tier has a product and a template exists", () => {
    const category = getCategory("aeropuertos")!;
    WOO_PRODUCTS["aero-1"] = 42;
    const action = licenseAction(category, category.tiers![0], 3, TEMPLATE);
    expect(action).toEqual({
      kind: "pay",
      href: "https://admin.example.org/?add-to-cart=42&quantity=3",
      label: "Pagar licencia",
    });
  });

  it("never offers payment for a tier with a transcription doubt", () => {
    const category = getCategory("restaurantes")!;
    const doubtful = category.tiers!.find((t) => t.id === "r-25-sin")!;
    WOO_PRODUCTS[doubtful.id] = 99;
    expect(licenseAction(category, doubtful, 1, TEMPLATE).kind).toBe("quote");
  });

  it("falls back to a quote without a checkout template", () => {
    const category = getCategory("aeropuertos")!;
    WOO_PRODUCTS["aero-1"] = 42;
    expect(licenseAction(category, category.tiers![0], 1, undefined).kind).toBe("quote");
  });
});
