import { festiveGstPercent, festivePricing, type FestivePriceVariant } from "@/data/festive-pricing";

export type PriceSharing = "double" | "triple" | "quad";
export type PriceFilter = "all" | "christmas" | "new-year" | "on-request";

export function formatPrice(amount: number, decimals = false) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  }).format(amount);
}

export function priceWithGst(amount: number) {
  return Math.round(amount * (100 + festiveGstPercent)) / 100;
}

export function getStartingPrice(slug: string, edition: PriceFilter = "all") {
  const variants = festivePricing[slug] ?? [];
  const exactEdition = variants.filter(variant => variant.edition === edition);
  const festive = variants.filter(variant => variant.edition === "festive");
  const seasonal = variants.filter(variant => variant.edition !== "standard");
  const standard = variants.filter(variant => variant.edition === "standard");
  const preferred = edition === "christmas" || edition === "new-year"
    ? exactEdition.length ? exactEdition : festive.length ? festive : standard
    : edition === "on-request" ? standard : seasonal.length ? seasonal : standard;

  // Keep the first listed departure origin, matching the package's main itinerary.
  // A cheaper tariff from another city is shown separately on the detail page.
  const primaryOrigin = preferred[0]?.origin;
  const candidates = preferred.filter(variant => variant.origin === primaryOrigin);
  let lowest: { amount: number; sharing: PriceSharing; variant: FestivePriceVariant } | undefined;
  for (const variant of candidates) {
    for (const sharing of ["double", "triple", "quad"] as const) {
      const amount = variant.rates[sharing];
      if (amount !== null && amount > 0 && (!lowest || amount < lowest.amount)) {
        lowest = { amount, sharing, variant };
      }
    }
  }
  return lowest;
}

export function startingPriceLabel(variant: FestivePriceVariant) {
  if (/white/i.test(variant.label)) return "White package from";
  if (/green/i.test(variant.label)) return "Green package from";
  if (variant.edition === "christmas") return "Christmas from";
  if (variant.edition === "new-year") return "New Year from";
  return variant.edition === "standard" ? "Standard from" : "Festive from";
}
