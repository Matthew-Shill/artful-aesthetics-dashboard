/**
 * Confirms old URLs 301/308 to the Essential anchors, and that those ids
 * exist in the rendered homepage HTML.
 *
 * Usage: node scripts/check-essential-redirects.mjs http://127.0.0.1:3456
 */

const base = (process.argv[2] || "http://127.0.0.1:3456").replace(/\/$/, "");

const categories = [
  "injectables",
  "skin",
  "weight-loss",
  "laser-hair-removal",
  "wellness",
  "cellulite-treatment",
  "microblading",
];

const treatments = [
  ["injectables", "non-surgical-nose-job"],
  ["injectables", "neurotoxin-treatment"],
  ["injectables", "dissolver"],
  ["injectables", "dermal-filler"],
  ["injectables", "sculptra"],
  ["injectables", "plla-pdo-threads"],
  ["injectables", "lip-filler"],
  ["skin", "plasma-pen-treatment"],
  ["skin", "microneedling"],
  ["skin", "ipl-treatment"],
  ["skin", "glow-treatment"],
  ["skin", "co2-ablative-treatment"],
  ["weight-loss", "weight-loss-injections"],
  ["laser-hair-removal", "laser-removal-treatments"],
  ["wellness", "nad-booster"],
  ["wellness", "glutathione-treatment"],
  ["wellness", "biotin"],
  ["wellness", "b12-shots"],
  ["wellness", "beauty-bag-iv"],
  ["wellness", "artful-iv-therapy"],
  ["cellulite-treatment", "aveli"],
  ["microblading", "microblading"],
];

const blog = {
  "microneedling-englewood-texture": "/#microneedling",
  "sculptra-denver-collagen": "/#sculptra",
  "dermal-filler-englewood-denver": "/#dermal-filler",
  "dermal-fillers-real-scoop": "/#dermal-filler",
  "lip-filler-denver-metro": "/#lip-filler",
  "best-botox-near-denver": "/#neurotoxin-treatment",
  "preventative-botox-maintenance": "/#neurotoxin-treatment",
  "how-botox-works": "/#neurotoxin-treatment",
  "facial-botox-injection-sites": "/#neurotoxin-treatment",
  "dissolving-dermal-fillers": "/#dissolver",
  "neofound-skin-rejuvenation": "/#skin",
  "laser-treatments-acne": "/#skin",
  "medical-grade-skincare": "/#skin",
  "exercise-skincare-routine": "/#skin",
  "modern-aesthetic-journey": "/",
};

const cases = [
  ["/denver", "/#visit"],
  ["/englewood", "/#visit"],
  ["/consultation", "/#consultation"],
  ["/book", "/#book"],
  ["/contact", "/#contact"],
  ["/blog", "/"],
  ["/services", "/#treatments"],
  ...categories.map((category) => [`/services/${category}`, `/#${category}`]),
  ...treatments.map(([category, slug]) => [
    `/services/${category}/${slug}`,
    category === "microblading" ? "/#microblading" : `/#${slug}`,
  ]),
  ...Object.entries(blog).map(([slug, dest]) => [`/blog/${slug}`, dest]),
];

function expectedParts(dest) {
  const hashIndex = dest.indexOf("#");
  if (hashIndex === -1) return { pathname: dest || "/", hash: "" };
  return {
    pathname: dest.slice(0, hashIndex) || "/",
    hash: dest.slice(hashIndex),
  };
}

async function checkRedirect(path, dest) {
  const response = await fetch(`${base}${path}`, { redirect: "manual" });
  const location = response.headers.get("location") || "";
  const status = response.status;
  let resolved = location;
  try {
    resolved = new URL(location, base).pathname + new URL(location, base).hash;
  } catch {
    resolved = location;
  }
  const expected = expectedParts(dest);
  const actual = expectedParts(resolved.startsWith("/") ? resolved : `/${resolved}`);
  const statusOk = status === 301 || status === 308;
  const pathOk = actual.pathname === expected.pathname && actual.hash === expected.hash;
  return {
    path,
    dest,
    status,
    location,
    pass: statusOk && pathOk,
  };
}

const home = await fetch(`${base}/`);
const homeHtml = await home.text();
const privacy = await fetch(`${base}/privacy`);
const missing = await fetch(`${base}/this-page-should-not-exist`);

const rows = [];
for (const [path, dest] of cases) {
  const result = await checkRedirect(path, dest);
  const hash = dest.includes("#") ? dest.slice(dest.indexOf("#") + 1) : "";
  const anchorOk = !hash || homeHtml.includes(`id="${hash}"`);
  rows.push({ ...result, anchorOk: result.pass && anchorOk, anchorMissing: hash && !homeHtml.includes(`id="${hash}"`) });
}

const failed = rows.filter((row) => !row.pass || row.anchorMissing);
console.log("path\tstatus\tlocation\tanchor\tresult");
for (const row of rows) {
  const anchor = row.dest.includes("#") ? (row.anchorMissing ? "MISSING" : "ok") : "—";
  console.log(`${row.path}\t${row.status}\t${row.location}\t${anchor}\t${row.pass && !row.anchorMissing ? "PASS" : "FAIL"}`);
}

console.log("\nPage status");
console.log(`/\t${home.status}\t${home.status === 200 ? "PASS" : "FAIL"}`);
console.log(`/privacy\t${privacy.status}\t${privacy.status === 200 ? "PASS" : "FAIL"}`);
console.log(`/this-page-should-not-exist\t${missing.status}\t${missing.status === 404 ? "PASS" : "FAIL"}`);
console.log(`\n${rows.length} redirects, ${failed.length} failed`);

if (failed.length || home.status !== 200 || privacy.status !== 200 || missing.status !== 404) {
  process.exit(1);
}
