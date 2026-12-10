import steed1 from "@/assets/steed-ember.webp.asset.json";
import steed2 from "@/assets/steed-volt.webp.asset.json";
import steed3 from "@/assets/steed-stack.webp.asset.json";
import steed4 from "@/assets/steed-prism.webp.asset.json";
import steed5 from "@/assets/steed-turbo.webp.asset.json";
import steed6 from "@/assets/steed-deep.webp.asset.json";
import steed7 from "@/assets/steed-comet.webp.asset.json";
import steed8 from "@/assets/steed-orbit.webp.asset.json";
import steed9 from "@/assets/steed-crown.webp.asset.json";
import ivoryAsset from "@/assets/ember-ivory.webp.asset.json";
import stallionAsset from "@/assets/ember-royal.webp.asset.json";
import silverAsset from "@/assets/ember-lemon.webp.asset.json";
import copperAsset from "@/assets/ember-peach.webp.asset.json";
import pearlAsset from "@/assets/ember-sage.webp.asset.json";
import goldAsset from "@/assets/ember-rose.webp.asset.json";
import asset22 from "@/assets/welcome.jpg.asset.json";

const GAME_ASSETS: Record<string, string> = {
  "/game/crew-mira.webp": pearlAsset.url,
  "/game/crew-pip.webp": ivoryAsset.url,
  "/game/crew-rex.webp": copperAsset.url,
  "/game/crew-volt.webp": silverAsset.url,
  "/game/crew-zenith.webp": goldAsset.url,
  "/game/nav-friends.webp": pearlAsset.url,
  "/game/nav-mine.webp": stallionAsset.url,
  "/game/nav-quests.webp": silverAsset.url,
  "/game/nav-servers.webp": copperAsset.url,
  "/game/nav-wallet.webp": goldAsset.url,
  "/game/srv-1.webp": steed1.url,
  "/game/srv-2.webp": steed2.url,
  "/game/srv-3.webp": steed3.url,
  "/game/srv-4.webp": steed4.url,
  "/game/srv-5.webp": steed5.url,
  "/game/srv-6.webp": steed6.url,
  "/game/srv-7.webp": steed7.url,
  "/game/srv-8.webp": steed8.url,
  "/game/srv-9.webp": steed9.url,
  "/game/talon-coin.png": stallionAsset.url,
  "/game/talon-coin.webp": stallionAsset.url,
  "/game/talon-icon.png": stallionAsset.url,
  "/game/welcome.jpg": asset22.url,
};

export function gameAsset(path: string): string {
  return GAME_ASSETS[path] ?? path;
}

export function bundledGameAsset(path: string): string | undefined {
  return GAME_ASSETS[path];
}

/**
 * Absolute, publicly fetchable URL for a catalog image.
 * Telegram downloads photo URLs itself, so it must not be pointed at a route
 * that the hosting auth wall can block.
 */
export function absoluteGameAsset(path: string, base: string): string {
  const asset = GAME_ASSETS[path];
  if (!asset) return `${base.replace(/\/$/, "")}${path}`;
  return asset.startsWith("http") ? asset : `${base.replace(/\/$/, "")}${asset}`;
}

export function isCrewAsset(url: string): boolean {
  return [stallionAsset.url, ivoryAsset.url, silverAsset.url, copperAsset.url, pearlAsset.url, goldAsset.url, steed1.url, steed2.url, steed3.url, steed4.url, steed5.url, steed6.url, steed7.url, steed8.url, steed9.url].includes(url);
}
