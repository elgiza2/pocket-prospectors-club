/* Monetag rewarded ads. The SDK loads only for the owner's own ad zone. */

/** The imported project's zone pays its original owner, so it is never used. */
const FOREIGN_ZONES = new Set(["12319491"]);

declare global {
  interface Window {
    [key: `show_${string}`]: ((arg?: unknown) => Promise<void>) | undefined;
  }
}

/** Returns the zone when ads may run on it, otherwise null. */
export function ownAdZone(zone: string | null | undefined): string | null {
  const z = (zone ?? "").trim();
  return /^\d{4,12}$/.test(z) && !FOREIGN_ZONES.has(z) ? z : null;
}

export function adsReady(zone?: string | null) {
  const z = ownAdZone(zone);
  return !!z && typeof window !== "undefined" && typeof window[`show_${z}`] === "function";
}

/** Adds the ad provider script once, only for the owner's zone. */
export function loadAds(zone?: string | null) {
  const z = ownAdZone(zone);
  if (!z || typeof document === "undefined") return false;
  if (document.querySelector(`script[data-zone="${z}"]`)) return true;
  const el = document.createElement("script");
  el.src = "https://libtl.com/sdk.js";
  el.async = true;
  el.dataset["zone"] = z;
  el.dataset["sdk"] = `show_${z}`;
  document.head.appendChild(el);
  return true;
}

/** Resolves when the user finished the rewarded ad; rejects if it failed or was skipped. */
export async function showRewardedAd(zone?: string | null) {
  const z = ownAdZone(zone);
  if (!z) throw new Error("Ads aren't set up yet");
  if (typeof window === "undefined") throw new Error("No window");
  loadAds(z);
  for (let i = 0; i < 20 && !adsReady(z); i++) await new Promise((r) => setTimeout(r, 250));
  const fn = window[`show_${z}`];
  if (!fn) throw new Error("Ads are still loading — try again in a moment");
  await fn();
}

/** Silent in-app interstitial used on screen changes to lift daily views. */
export function preloadInApp(zone?: string | null) {
  const z = ownAdZone(zone);
  const fn = z && typeof window !== "undefined" ? window[`show_${z}`] : undefined;
  if (!fn) return;
  try {
    void fn({ type: "inApp", inAppSettings: { frequency: 100, capping: 1, interval: 20, timeout: 3, everyPage: false } });
  } catch {
    /* ignore */
  }
}
