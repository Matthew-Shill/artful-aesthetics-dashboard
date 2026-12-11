/** Four treatment groups for the one-page menu. Old category ids stay as anchors. */

export const TREATMENT_TABS = [
  {
    id: "injectables",
    label: "Injectables",
    imageSlug: "injectables",
    imageAlt: "Injectables at Artful Aesthetic Medicine",
    intro: "Botox, fillers, lip enhancement, and threads, planned for a natural result.",
    categoryAnchors: ["injectables"],
    serviceSlugs: [
      "non-surgical-nose-job",
      "neurotoxin-treatment",
      "dissolver",
      "dermal-filler",
      "sculptra",
      "plla-pdo-threads",
      "lip-filler",
    ],
  },
  {
    id: "skin-laser",
    label: "Skin & Laser",
    imageSlug: "skin",
    imageAlt: "Skin and laser treatments at Artful Aesthetic Medicine",
    intro: "Microneedling, IPL, plasma pen, CO2, glow, and laser hair removal.",
    categoryAnchors: ["skin", "laser-hair-removal"],
    serviceSlugs: [
      "plasma-pen-treatment",
      "microneedling",
      "ipl-treatment",
      "glow-treatment",
      "co2-ablative-treatment",
      "laser-removal-treatments",
    ],
  },
  {
    id: "wellness",
    label: "Wellness",
    imageSlug: "wellness",
    imageAlt: "Wellness treatments at Artful Aesthetic Medicine",
    intro: "IV therapy, vitamin shots, and physician-supervised weight loss support.",
    categoryAnchors: ["wellness", "weight-loss"],
    serviceSlugs: [
      "nad-booster",
      "glutathione-treatment",
      "biotin",
      "b12-shots",
      "beauty-bag-iv",
      "artful-iv-therapy",
      "weight-loss-injections",
    ],
  },
  {
    id: "body-brows",
    label: "Body & Brows",
    imageSlug: "cellulite-treatment",
    imageAlt: "Aveli cellulite treatment at Artful Aesthetic Medicine",
    intro: "Aveli for cellulite dimpling, and hair-stroke brows designed by Erica.",
    categoryAnchors: ["cellulite-treatment", "microblading"],
    serviceSlugs: ["aveli", "microblading"],
  },
];

/** One line, drawn from the existing description. Each is 110 characters or fewer. */
export const SHORT_DESCRIPTIONS = {
  "non-surgical-nose-job": "Filler to reshape the nose without surgery.",
  "neurotoxin-treatment": "Relaxes expression lines while keeping natural movement.",
  dissolver: "Breaks down hyaluronic acid filler to correct lumps or migration.",
  "dermal-filler": "Restores volume and balances facial proportions.",
  sculptra: "Stimulates your own collagen for gradual rejuvenation.",
  "plla-pdo-threads": "Dissolvable threads that lift skin and spur collagen.",
  "lip-filler": "Enhances lip volume, shape, and symmetry.",
  "plasma-pen-treatment": "Tightens eyelids and fine lines without surgery.",
  microneedling: "Renews skin for texture, pores, and acne scarring.",
  "ipl-treatment": "Light therapy for sun spots, redness, and capillaries.",
  "glow-treatment": "Hydrating facial with no downtime, for an easy glow.",
  "co2-ablative-treatment": "Resurfaces damaged skin for a smoother, even tone.",
  "laser-removal-treatments": "Reduces hair at the root for long-term smoothness.",
  "nad-booster": "IV NAD+ for energy, mental clarity, and cellular health.",
  "glutathione-treatment": "Antioxidant IV for detox support and skin brightness.",
  biotin: "A quick shot for healthy hair, skin, and nails.",
  "b12-shots": "A fast shot to support energy and metabolism.",
  "beauty-bag-iv": "An IV blend for skin, hair, and hydration.",
  "artful-iv-therapy": "IV blends for hydration, energy, and glow.",
  "weight-loss-injections": "A supervised program with a personal plan and follow-up.",
  aveli: "Releases the bands that cause cellulite dimpling.",
  microblading: "Hair-stroke brows, mapped to your face.",
};

export function splitSentences(text) {
  const normalized = String(text || "")
    .replace(/\s*\n+\s*/g, " ")
    .trim();
  const parts = normalized
    .split(/(?<=[.!?])\s+(?=[A-Z“"])/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  return parts.length ? parts : normalized ? [normalized] : [];
}

export function descriptionExcerpt(text, max = 3) {
  return splitSentences(text).slice(0, max).join(" ");
}

export function panelAnchorIds(tab) {
  const ids = new Set([tab.id, ...tab.categoryAnchors]);
  for (const slug of tab.serviceSlugs) ids.delete(slug);
  return [...ids];
}

export function resolveTreatmentHash(id) {
  const key = String(id || "").replace(/^#/, "");
  if (!key) return null;
  for (const tab of TREATMENT_TABS) {
    if (tab.serviceSlugs.includes(key)) {
      return { tabId: tab.id, serviceSlug: key };
    }
  }
  for (const tab of TREATMENT_TABS) {
    if (tab.id === key || tab.categoryAnchors.includes(key)) {
      return { tabId: tab.id, serviceSlug: null };
    }
  }
  return null;
}
