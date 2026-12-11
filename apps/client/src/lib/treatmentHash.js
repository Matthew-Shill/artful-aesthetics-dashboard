export const TREATMENT_HASH_EVENT = "artful:treatment-hash";

/**
 * Open a treatment deep link without the browser scrolling to a hidden panel.
 * pushState keeps the hash on the back button; tab clicks do not call this.
 */
export function openTreatmentHash(hash) {
  if (typeof window === "undefined") return;
  const id = String(hash || "").replace(/^#/, "");
  if (!id) return;
  const next = `#${id}`;
  if (window.location.hash !== next) {
    window.history.pushState(null, "", next);
  }
  window.dispatchEvent(new CustomEvent(TREATMENT_HASH_EVENT, { detail: id }));
}
