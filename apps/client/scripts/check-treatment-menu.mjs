/**
 * Heights, source content, keyboard, and deep-link behavior for the treatments menu.
 * Usage: node scripts/check-treatment-menu.mjs http://127.0.0.1:3456
 */
import { chromium } from "playwright";

const base = (process.argv[2] || "http://127.0.0.1:3456").replace(/\/$/, "");

const treatments = [
  ["non-surgical-nose-job", "injectables", "Non-Surgical Nose Job", "$1,050"],
  ["neurotoxin-treatment", "injectables", "Botox", "From $7 / unit"],
  ["dissolver", "injectables", "Dissolver", "At consultation"],
  ["dermal-filler", "injectables", "Dermal Filler", "At consultation"],
  ["sculptra", "injectables", "Sculptra", "Pricing by consultation"],
  ["plla-pdo-threads", "injectables", "PLLA PDO Threads", "At consultation"],
  ["lip-filler", "injectables", "Lip Filler", "At consultation"],
  ["plasma-pen-treatment", "skin-laser", "Plasma Pen Treatment", "At consultation"],
  ["microneedling", "skin-laser", "Microneedling", "From $500"],
  ["ipl-treatment", "skin-laser", "IPL Treatment", "$250"],
  ["glow-treatment", "skin-laser", "Glow Treatment", "$250"],
  ["co2-ablative-treatment", "skin-laser", "CO2 Ablative Treatment", "$800"],
  ["laser-removal-treatments", "skin-laser", "Laser Removal Treatments", "At consultation"],
  ["nad-booster", "wellness", "NAD+ Booster", "$60"],
  ["glutathione-treatment", "wellness", "Glutathione Treatment", "$35"],
  ["biotin", "wellness", "Biotin", "$35"],
  ["b12-shots", "wellness", "B12 Shots", "$25"],
  ["beauty-bag-iv", "wellness", "Beauty Bag IV", "$180"],
  ["artful-iv-therapy", "wellness", "Artful IV Therapy", "$300"],
  ["weight-loss-injections", "wellness", "Weight Loss Injections", "$99"],
  ["aveli", "body-brows", "Aveli", "$2,899"],
  ["microblading", "body-brows", "Microblading", "$700"],
];

const categories = [
  ["injectables", "injectables"],
  ["skin", "skin-laser"],
  ["laser-hair-removal", "skin-laser"],
  ["wellness", "wellness"],
  ["weight-loss", "wellness"],
  ["cellulite-treatment", "body-brows"],
  ["skin-laser", "skin-laser"],
  ["body-brows", "body-brows"],
];

const drugPattern = /semaglutide|ozempic|wegovy|mounjaro|tirzepatide|zepbound|saxenda/i;

function log(status, message) {
  console.log(`${status}\t${message}`);
}

async function measure(page, width, height) {
  await page.setViewportSize({ width, height });
  await page.goto(`${base}/`, { waitUntil: "load" });
  await page.waitForSelector("#treatments [role=tab][aria-selected=true]");
  return page.evaluate(() => {
    const treatmentsEl = document.getElementById("treatments");
    const open = [...document.querySelectorAll("#treatments [aria-expanded=true]")];
    return {
      treatments: Math.round(treatmentsEl.getBoundingClientRect().height),
      page: document.documentElement.scrollHeight,
      openRows: open.length,
      hiddenPanels: document.querySelectorAll("#treatments [role=tabpanel][hidden]").length,
    };
  });
}

async function visibleBelowHeader(page, id) {
  return page.waitForFunction(
    (targetId) => {
      const el = document.getElementById(targetId);
      const header = document.querySelector("header");
      if (!el || !header) return false;
      const box = el.getBoundingClientRect();
      const headerBottom = header.getBoundingClientRect().bottom;
      const tabBar = document.querySelector("[role=tablist]")?.parentElement;
      const tabBottom = tabBar ? tabBar.getBoundingClientRect().bottom : headerBottom;
      const stickyTabs = tabBar && getComputedStyle(tabBar).position === "sticky";
      const clearance = stickyTabs ? Math.max(headerBottom, tabBottom) : headerBottom;
      const inView = box.top >= clearance - 2 && box.top < window.innerHeight - 8;
      return inView && box.height > 0;
    },
    id,
    { timeout: 4000 }
  );
}

const browser = await chromium.launch();
const page = await browser.newPage();
const failures = [];

try {
  const desktop = await measure(page, 1024, 768);
  const desktopOk = desktop.treatments <= 1100 && desktop.page <= 7000 && desktop.openRows === 0;
  log(desktopOk ? "PASS" : "FAIL", `desktop 1024 treatments=${desktop.treatments} page=${desktop.page} open=${desktop.openRows} hiddenPanels=${desktop.hiddenPanels}`);
  if (!desktopOk) failures.push("desktop height");

  const mobile = await measure(page, 375, 812);
  const mobileOk = mobile.treatments <= 2200 && mobile.page <= 10500 && mobile.openRows === 0;
  log(mobileOk ? "PASS" : "FAIL", `mobile 375 treatments=${mobile.treatments} page=${mobile.page} open=${mobile.openRows}`);
  if (!mobileOk) failures.push("mobile height");

  const html = await page.content();
  const missingNames = treatments.filter(([, , title]) => !html.includes(title));
  const missingPrices = [];
  for (const [slug, , , price] of treatments) {
    const row = html.split(`id="${slug}"`)[1]?.slice(0, 1200) || "";
    if (!row.includes(price)) missingPrices.push(`${slug}:${price}`);
  }
  const drugs = drugPattern.test(html) ? "drug name found" : "no drug names";
  const sourceOk = missingNames.length === 0 && missingPrices.length === 0 && drugs === "no drug names";
  log(sourceOk ? "PASS" : "FAIL", `source names=${22 - missingNames.length}/22 prices=${22 - missingPrices.length}/22 ${drugs} ${missingPrices.join(",")}`);
  if (!sourceOk) failures.push("source");

  await page.setViewportSize({ width: 1280, height: 900 });
  for (const [slug, tab] of treatments) {
    await page.goto(`${base}/#${slug}`, { waitUntil: "load" });
    const tabSelected = await page.locator(`#treatment-tab-${tab}`).getAttribute("aria-selected");
    const expanded = await page.locator(`#${slug} button`).getAttribute("aria-expanded");
    const panelHidden = await page.locator(`#treatment-panel-${tab}`).getAttribute("hidden");
    let visible = false;
    try {
      await visibleBelowHeader(page, slug);
      visible = true;
    } catch {
      visible = false;
    }
    const ok = tabSelected === "true" && expanded === "true" && panelHidden === null && visible;
    log(ok ? "PASS" : "FAIL", `#${slug} tab=${tabSelected} expanded=${expanded} hidden=${panelHidden} visible=${visible}`);
    if (!ok) failures.push(slug);
  }

  for (const [slug, tab] of categories) {
    await page.goto(`${base}/#${slug}`, { waitUntil: "load" });
    const tabSelected = await page.locator(`#treatment-tab-${tab}`).getAttribute("aria-selected");
    const panelHidden = await page.locator(`#treatment-panel-${tab}`).getAttribute("hidden");
    let visible = false;
    try {
      await visibleBelowHeader(page, slug);
      visible = true;
    } catch {
      visible = false;
    }
    const ok = tabSelected === "true" && panelHidden === null && visible;
    log(ok ? "PASS" : "FAIL", `category #${slug} tab=${tabSelected} hidden=${panelHidden} visible=${visible}`);
    if (!ok) failures.push(slug);
  }

  await page.goto(`${base}/#visit`, { waitUntil: "load" });
  for (const id of ["visit", "contact", "book"]) {
    let visible = false;
    try {
      await visibleBelowHeader(page, id);
      visible = true;
    } catch {
      visible = false;
    }
    log(visible ? "PASS" : "FAIL", `#${id} visible=${visible}`);
    if (!visible) failures.push(id);
  }

  await page.goto(`${base}/`, { waitUntil: "load" });
  const hashBefore = await page.evaluate(() => location.hash);
  await page.locator("#treatment-tab-wellness").click();
  const hashAfter = await page.evaluate(() => location.hash);
  const wellnessSelected = await page.locator("#treatment-tab-wellness").getAttribute("aria-selected");
  const tabHashOk = hashBefore === hashAfter && wellnessSelected === "true";
  log(tabHashOk ? "PASS" : "FAIL", `tab click hash before=${hashBefore || "(empty)"} after=${hashAfter || "(empty)"}`);
  if (!tabHashOk) failures.push("tab hash");

  await page.locator("#treatment-tab-injectables").focus();
  await page.keyboard.press("ArrowRight");
  const afterRight = await page.locator("#treatment-tab-skin-laser").getAttribute("aria-selected");
  const focused = await page.evaluate(() => document.activeElement?.id || "");
  await page.keyboard.press("End");
  const afterEnd = await page.locator("#treatment-tab-body-brows").getAttribute("aria-selected");
  await page.keyboard.press("Home");
  const afterHome = await page.locator("#treatment-tab-injectables").getAttribute("aria-selected");
  const keysOk = afterRight === "true" && focused === "treatment-tab-skin-laser" && afterEnd === "true" && afterHome === "true";
  log(keysOk ? "PASS" : "FAIL", `keys right=${afterRight} focus=${focused} end=${afterEnd} home=${afterHome}`);
  if (!keysOk) failures.push("keys");

  const outline = await page.evaluate(() => {
    const tab = document.getElementById("treatment-tab-injectables");
    tab.focus();
    return getComputedStyle(tab).outlineStyle;
  });
  await page.locator("#non-surgical-nose-job button").focus();
  await page.keyboard.press("Enter");
  const enterOpen = await page.locator("#non-surgical-nose-job button").getAttribute("aria-expanded");
  await page.keyboard.press("Space");
  const spaceClosed = await page.locator("#non-surgical-nose-job button").getAttribute("aria-expanded");
  await page.keyboard.press("Space");
  const spaceOpen = await page.locator("#non-surgical-nose-job button").getAttribute("aria-expanded");
  const rowOutline = await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle);
  const keyRowOk = enterOpen === "true" && spaceClosed === "false" && spaceOpen === "true" && outline !== "none" && rowOutline !== "none";
  log(keyRowOk ? "PASS" : "FAIL", `enter=${enterOpen} spaceClosed=${spaceClosed} spaceOpen=${spaceOpen} tabOutline=${outline} rowOutline=${rowOutline}`);
  if (!keyRowOk) failures.push("row keys");

  await page.keyboard.press("Tab");
  const bookFocused = await page.evaluate(() => document.activeElement?.textContent?.trim() || "");
  log(bookFocused.startsWith("Book ") ? "PASS" : "FAIL", `tab from open row lands on ${bookFocused}`);
  if (!bookFocused.startsWith("Book ")) failures.push("book focus");

  const shifts = await page.evaluate(async () => {
    const entries = [];
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) entries.push(entry.value);
      }
    });
    observer.observe({ type: "layout-shift", buffered: true });
    document.getElementById("treatment-tab-wellness").click();
    await new Promise((resolve) => setTimeout(resolve, 300));
    document.querySelector("#nad-booster button")?.click();
    await new Promise((resolve) => setTimeout(resolve, 300));
    observer.disconnect();
    return entries.reduce((sum, value) => sum + value, 0);
  });
  log(shifts === 0 ? "PASS" : "FAIL", `unexpected layout shift ${shifts}`);
  if (shifts !== 0) failures.push("cls");

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`${base}/#lip-filler`, { waitUntil: "load" });
  try {
    await visibleBelowHeader(page, "lip-filler");
    const selected = await page.locator("#treatment-tab-injectables").getAttribute("aria-selected");
    log(selected === "true" ? "PASS" : "FAIL", `mobile deep link lip-filler tab=${selected}`);
    if (selected !== "true") failures.push("mobile deep link");
  } catch (error) {
    log("FAIL", `mobile deep link ${error.message}`);
    failures.push("mobile deep link");
  }
} finally {
  await browser.close();
}

console.log(failures.length ? `\n${failures.length} failed` : "\nall checks passed");
if (failures.length) process.exit(1);
