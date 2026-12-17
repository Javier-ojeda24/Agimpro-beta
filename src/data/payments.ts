import { isPayable, type Category, type Tier } from "./licenses";

/**
 * Online payment is handled by the existing WooCommerce store (BAC Credomatic gateway).
 *
 * To enable the "Pagar licencia" button for a tier:
 * 1. Create a product for it in WooCommerce and note its ID.
 * 2. Add `"<tier id>": <product id>` to WOO_PRODUCTS below.
 * 3. Set NEXT_PUBLIC_CHECKOUT_URL_TEMPLATE, for example
 *    https://admin.aginpro.org/?add-to-cart={productId}&quantity={quantity}
 *
 * A tier with no product, or with a transcription doubt (`review`), falls back to a quote request.
 * Product IDs are never guessed.
 */
export const WOO_PRODUCTS: Record<string, number> = {
  // "b-25-bar": 123,
};

export type LicenseAction =
  | { kind: "pay"; href: string; label: string }
  | { kind: "quote"; href: string; label: string };

export function quoteHref(subject: string): string {
  return `/contacto?asunto=${encodeURIComponent(subject)}#formulario`;
}

export function licenseAction(
  category: Category,
  tier: Tier | undefined,
  quantity: number,
  template = process.env.NEXT_PUBLIC_CHECKOUT_URL_TEMPLATE,
): LicenseAction {
  const subject = tier
    ? `Licencia: ${category.name} (${[tier.variant, tier.label].filter(Boolean).join(", ")})`
    : `Licencia: ${category.name}`;
  const productId = tier ? WOO_PRODUCTS[tier.id] : undefined;
  if (tier && isPayable(tier) && productId && template) {
    const href = template
      .replace("{productId}", String(productId))
      .replace("{quantity}", String(Math.max(1, Math.floor(quantity))));
    return { kind: "pay", href, label: "Pagar licencia" };
  }
  return { kind: "quote", href: quoteHref(subject), label: "Solicitar esta licencia" };
}
