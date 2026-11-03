export type FestivePriceEdition = "standard" | "festive" | "christmas" | "new-year";

export interface FestivePriceVariant {
  id: string;
  label: string;
  edition: FestivePriceEdition;
  origin?: string;
  rates: {
    double: number | null;
    triple: number | null;
    quad: number | null;
  };
  note?: string;
}

export const festiveGstPercent = 5;

export const festivePriceNote =
  "Indicative prices are per person, excluding 5% GST. Your final ExploreYatri quote depends on the selected departure, sharing option and confirmed services.";

// Prices are copied exactly from the supplied verified pricing appendix, section A.
// PDF references below identify appendix entries for review; these are reference
// rates, not confirmed selling prices or live departure availability. A null rate
// means that sharing option was not quoted; it must never be treated as zero.
export const festivePricing: Record<string, FestivePriceVariant[]> = {
  "himachal-manali-kasol-jibhi-tirthan": [
    {
      // PDF #13, p. 13: festive 4N/5D Manali, Kasol and Jibhi variant.
      id: "himachal-manali-festive",
      label: "Festive edition",
      edition: "festive",
      origin: "Delhi",
      rates: { double: 19999, triple: 18999, quad: 17999 },
      note: "Festive 4-night itinerary covering Manali, Kasol and Jibhi. Confirm the selected departure and final arrangements.",
    },
    {
      // PDF #01, p. 13: standard/Holi version, separate from festive pricing.
      id: "himachal-manali-standard",
      label: "Standard edition",
      edition: "standard",
      origin: "Delhi",
      rates: { double: 13999, triple: 13499, quad: 12999 },
      note: "Standard itinerary estimate. Christmas, New Year and special weekend rates may differ.",
    },
  ],
  "kashmir-winter-backpacking": [
    {
      // PDF #17a, p. 13. Keep Delhi first: the visible itinerary includes Delhi transit.
      id: "kashmir-winter-delhi",
      label: "Standard edition · from Delhi",
      edition: "standard",
      origin: "Delhi",
      rates: { double: 23499, triple: 21499, quad: null },
      note: "Includes the Delhi departure option. Christmas and New Year batch prices may be higher; confirm your final quote.",
    },
    {
      // PDF #17b, p. 13: different departure-origin tariff.
      id: "kashmir-winter-jammu-srinagar",
      label: "Standard edition · from Jammu/Srinagar",
      edition: "standard",
      origin: "Jammu/Srinagar",
      rates: { double: 21499, triple: 19499, quad: null },
      note: "Alternative joining-point tariff; Delhi transfers are not included in this rate. Confirm the exact meeting point and holiday supplement.",
    },
  ],
  "tirthan-jibhi-raghupur-shoja": [
    {
      // PDF #21, p. 10.
      id: "tirthan-standard",
      label: "Standard edition",
      edition: "standard",
      origin: "Delhi",
      rates: { double: 7999, triple: 7499, quad: 6999 },
      note: "Standard itinerary estimate. Confirm the final price for your Christmas or New Year departure.",
    },
  ],
  "himachal-mcleodganj-bir-tirthan": [
    {
      // PDF #16, p. 12.
      id: "himachal-mcleodganj-standard",
      label: "Standard edition",
      edition: "standard",
      origin: "Delhi",
      rates: { double: 15999, triple: 14999, quad: 13999 },
      note: "Standard itinerary estimate. Special weekend and holiday departures may cost more.",
    },
  ],
  "mcleodganj-triund-camping": [
    {
      // PDF #20, p. 11.
      id: "mcleodganj-triund-standard",
      label: "Standard edition",
      edition: "standard",
      origin: "Delhi",
      rates: { double: 7499, triple: 6999, quad: 6499 },
      note: "Standard itinerary estimate. Festive departure dates and any holiday supplement require confirmation.",
    },
  ],
  "mcleodganj-bir-billing-escape": [
    {
      // PDF #02, p. 11: dedicated festive version.
      id: "mcleodganj-bir-festive",
      label: "Festive edition",
      edition: "festive",
      origin: "Delhi",
      rates: { double: 10999, triple: 10499, quad: 9999 },
    },
    {
      // PDF #19, p. 12: regular version, distinct from festive services.
      id: "mcleodganj-bir-standard",
      label: "Standard edition",
      edition: "standard",
      origin: "Delhi",
      rates: { double: 8999, triple: 8499, quad: 7999 },
      note: "Regular itinerary pricing; festive services and departure prices are separate.",
    },
  ],
  "kashmir-valley-experience": [
    {
      // PDF #15, p. 12: Srinagar-to-Srinagar, not the Kashmir Winter route.
      id: "kashmir-valley-standard",
      label: "Standard edition · Srinagar to Srinagar",
      edition: "standard",
      origin: "Srinagar",
      rates: { double: 21999, triple: 19999, quad: null },
      note: "Srinagar-to-Srinagar land package. Special holiday batches may vary; airport pickup and drop are not included.",
    },
  ],
  "manali-kasol-solang-adventure": [
    {
      // PDF #08, p. 11: festive Manali, Sissu and Kasol, 2N/3D at destination.
      id: "manali-kasol-festive",
      label: "Festive edition · 2 nights / 3 days",
      edition: "festive",
      origin: "Delhi",
      rates: { double: 10999, triple: 10499, quad: 9999 },
    },
    {
      // PDF #18, p. 11. The new 3N/4D route (#10) is deliberately excluded.
      id: "manali-kasol-standard",
      label: "Standard edition · 2 nights / 3 days",
      edition: "standard",
      origin: "Delhi",
      rates: { double: 7999, triple: 7499, quad: 6999 },
      note: "Standard 2-night itinerary pricing. Special weekend and festive departures may have different rates.",
    },
  ],
  "jaisalmer-desert-golden-city": [
    {
      // PDF #05, p. 11: Christmas rates must not be applied to New Year.
      id: "jaisalmer-christmas",
      label: "Christmas edition",
      edition: "christmas",
      origin: "Delhi",
      rates: { double: 12999, triple: 11999, quad: 10999 },
    },
    {
      // PDF #06, p. 11: separate New Year brochure and rates.
      id: "jaisalmer-new-year",
      label: "New Year edition",
      edition: "new-year",
      origin: "Delhi",
      rates: { double: 15999, triple: 14999, quad: 13999 },
    },
  ],
  "chopta-tungnath-chandrashila-festive": [
    {
      // PDF #07a, p. 11: separate named package tier.
      id: "chopta-green-festive",
      label: "Green package · festive",
      edition: "festive",
      origin: "Delhi",
      rates: { double: 8999, triple: 8499, quad: 7999 },
      note: "Green and White are different package tiers. Confirm the stays and benefits of this option before booking.",
    },
    {
      // PDF #07b, p. 11: lower rate is specific to the White tier.
      id: "chopta-white-festive",
      label: "White package · festive",
      edition: "festive",
      origin: "Delhi",
      rates: { double: 7499, triple: 6999, quad: 6499 },
      note: "White and Green are different package tiers. Confirm the stays and benefits of this option before booking.",
    },
  ],
  "spiti-winter-chitkul-kaza-kalpa": [
    {
      // PDF #04, p. 15. No quad-sharing price was supplied.
      id: "spiti-festive-delhi",
      label: "Festive edition · from Delhi",
      edition: "festive",
      origin: "Delhi",
      rates: { double: 22499, triple: 21499, quad: null },
    },
  ],
  "auli-snow-skiing-escape": [
    {
      // PDF #03, p. 11.
      id: "auli-festive",
      label: "Festive edition",
      edition: "festive",
      origin: "Delhi",
      rates: { double: 9999, triple: 9499, quad: 8999 },
    },
  ],
  "chopta-tungnath-auli-snow": [
    {
      // PDF #09, p. 12. The new Auli/Chopta/Rishikesh route (#12) is separate.
      id: "chopta-auli-festive",
      label: "Festive edition · 3 nights / 4 days",
      edition: "festive",
      origin: "Delhi",
      rates: { double: 13499, triple: 12999, quad: 12499 },
    },
  ],
};
