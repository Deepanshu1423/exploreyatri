import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import ts from "typescript";

// Independent fixtures transcribed from section A of the user-supplied verified
// pricing appendix. Values are double, triple and quad sharing before 5% GST.
export const verifiedRateFixtures = [
  ["himachal-manali-kasol-jibhi-tirthan", "himachal-manali-festive", "festive", "Delhi", 19999, 18999, 17999],
  ["himachal-manali-kasol-jibhi-tirthan", "himachal-manali-standard", "standard", "Delhi", 13999, 13499, 12999],
  ["kashmir-winter-backpacking", "kashmir-winter-delhi", "standard", "Delhi", 23499, 21499, null],
  ["kashmir-winter-backpacking", "kashmir-winter-jammu-srinagar", "standard", "Jammu/Srinagar", 21499, 19499, null],
  ["tirthan-jibhi-raghupur-shoja", "tirthan-standard", "standard", "Delhi", 7999, 7499, 6999],
  ["himachal-mcleodganj-bir-tirthan", "himachal-mcleodganj-standard", "standard", "Delhi", 15999, 14999, 13999],
  ["mcleodganj-triund-camping", "mcleodganj-triund-standard", "standard", "Delhi", 7499, 6999, 6499],
  ["mcleodganj-bir-billing-escape", "mcleodganj-bir-festive", "festive", "Delhi", 10999, 10499, 9999],
  ["mcleodganj-bir-billing-escape", "mcleodganj-bir-standard", "standard", "Delhi", 8999, 8499, 7999],
  ["kashmir-valley-experience", "kashmir-valley-standard", "standard", "Srinagar", 21999, 19999, null],
  ["manali-kasol-solang-adventure", "manali-kasol-festive", "festive", "Delhi", 10999, 10499, 9999],
  ["manali-kasol-solang-adventure", "manali-kasol-standard", "standard", "Delhi", 7999, 7499, 6999],
  ["jaisalmer-desert-golden-city", "jaisalmer-christmas", "christmas", "Delhi", 12999, 11999, 10999],
  ["jaisalmer-desert-golden-city", "jaisalmer-new-year", "new-year", "Delhi", 15999, 14999, 13999],
  ["chopta-tungnath-chandrashila-festive", "chopta-green-festive", "festive", "Delhi", 8999, 8499, 7999],
  ["chopta-tungnath-chandrashila-festive", "chopta-white-festive", "festive", "Delhi", 7499, 6999, 6499],
  ["spiti-winter-chitkul-kaza-kalpa", "spiti-festive-delhi", "festive", "Delhi", 22499, 21499, null],
  ["auli-snow-skiing-escape", "auli-festive", "festive", "Delhi", 9999, 9499, 8999],
  ["chopta-tungnath-auli-snow", "chopta-auli-festive", "festive", "Delhi", 13499, 12999, 12499],
];

// Section B supplies exact GST-inclusive amounts, including paise.
export const gstTotalFixtures = new Map([
  [6499, 6823.95], [6999, 7348.95], [7499, 7873.95], [7999, 8398.95],
  [8499, 8923.95], [8999, 9448.95], [9499, 9973.95], [9999, 10498.95],
  [10499, 11023.95], [10999, 11548.95], [11999, 12598.95], [12499, 13123.95],
  [12999, 13648.95], [13499, 14173.95], [13999, 14698.95], [14999, 15748.95],
  [15999, 16798.95], [17999, 18898.95], [18999, 19948.95], [19499, 20473.95],
  [19999, 20998.95], [21499, 22573.95], [21999, 23098.95], [22499, 23623.95],
  [23499, 24673.95],
]);

export const defaultPriceFixtures = [
  ["himachal-manali-kasol-jibhi-tirthan", 17999, "quad", "himachal-manali-festive"],
  ["kashmir-winter-backpacking", 21499, "triple", "kashmir-winter-delhi"],
  ["tirthan-jibhi-raghupur-shoja", 6999, "quad", "tirthan-standard"],
  ["himachal-mcleodganj-bir-tirthan", 13999, "quad", "himachal-mcleodganj-standard"],
  ["mcleodganj-triund-camping", 6499, "quad", "mcleodganj-triund-standard"],
  ["mcleodganj-bir-billing-escape", 9999, "quad", "mcleodganj-bir-festive"],
  ["kashmir-valley-experience", 19999, "triple", "kashmir-valley-standard"],
  ["manali-kasol-solang-adventure", 9999, "quad", "manali-kasol-festive"],
  ["jaisalmer-desert-golden-city", 10999, "quad", "jaisalmer-christmas"],
  ["chopta-tungnath-chandrashila-festive", 6499, "quad", "chopta-white-festive"],
  ["spiti-winter-chitkul-kaza-kalpa", 21499, "triple", "spiti-festive-delhi"],
  ["auli-snow-skiing-escape", 8999, "quad", "auli-festive"],
  ["chopta-tungnath-auli-snow", 12499, "quad", "chopta-auli-festive"],
];

// Load the pure TypeScript price modules without a separate build or dependency.
const require = createRequire(import.meta.url);
const modules = new Map();
function loadTypeScript(file) {
  const location = path.resolve(file);
  if (modules.has(location)) return modules.get(location);
  const loadedModule = { exports: {} };
  modules.set(location, loadedModule.exports);
  const { outputText } = ts.transpileModule(readFileSync(location, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const localRequire = specifier => specifier.startsWith("@/")
    ? loadTypeScript(path.join("src", `${specifier.slice(2)}.ts`))
    : require(specifier);
  new Function("require", "module", "exports", outputText)(localRequire, loadedModule, loadedModule.exports);
  return loadedModule.exports;
}

const { festivePricing, festiveGstPercent } = loadTypeScript("src/data/festive-pricing.ts");
const { getStartingPrice, priceWithGst, formatPrice, startingPriceLabel } = loadTypeScript("src/components/festive/pricing.ts");
assert.equal(festiveGstPercent, 5);
assert.equal(Object.keys(festivePricing).length, 13, "Prices must cover the 13 existing routes.");
assert.equal(Object.values(festivePricing).flat().length, 19, "Keep each source rate version separate.");
assert.equal(new Set(Object.values(festivePricing).flat().map(variant => variant.id)).size, 19, "Variant identifiers must be unique.");
for (const [slug, id, edition, origin, double, triple, quad] of verifiedRateFixtures) {
  const variant = festivePricing[slug]?.find(option => option.id === id);
  assert(variant, `Missing source price version: ${id}`);
  assert.equal(variant.edition, edition, id);
  assert.equal(variant.origin, origin, id);
  assert.deepEqual(variant.rates, { double, triple, quad }, `Price differs from supplied appendix: ${id}`);
}
for (const [base, total] of gstTotalFixtures) {
  assert.equal(priceWithGst(base), total, `GST total differs from section B for ${base}`);
  assert(formatPrice(total, true).endsWith(".95"), "GST totals must retain exact paise.");
}
for (const [slug, amount, sharing, id] of defaultPriceFixtures) {
  const price = getStartingPrice(slug);
  assert(price, slug);
  assert.equal(price.amount, amount, `Starting price mismatch: ${slug}`);
  assert.equal(price.sharing, sharing, slug);
  assert.equal(price.variant.id, id, `Wrong origin/season/tier selected: ${slug}`);
}
for (const [edition, amount, id] of [["christmas", 10999, "jaisalmer-christmas"], ["new-year", 13999, "jaisalmer-new-year"]]) {
  const price = getStartingPrice("jaisalmer-desert-golden-city", edition);
  assert.equal(price.amount, amount, "Jaisalmer holiday prices are different.");
  assert.equal(price.variant.id, id);
}
assert.match(startingPriceLabel(getStartingPrice("chopta-tungnath-chandrashila-festive").variant), /White/, "The lower Chopta tariff must identify the White package tier.");
assert.match(startingPriceLabel(getStartingPrice("tirthan-jibhi-raghupur-shoja", "new-year").variant), /Standard/, "A standard estimate must not be relabelled as a confirmed holiday rate.");
assert.equal(getStartingPrice("missing-package"), undefined);
console.log("Pricing checks passed: 13 routes, 19 verified rate versions, 25 exact GST totals, season/origin/tier selection and missing-rate handling.");
