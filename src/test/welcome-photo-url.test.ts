import { describe, expect, it } from "vitest";
import { absoluteGameAsset } from "@/lib/game-assets";

const APP = "https://project--89aa3ca3-e853-4b0f-bafe-36a485749375-dev.lovable.app";

describe("the picture Telegram shows after /start", () => {
  it("is an absolute CDN URL, not the /game route the hosting auth wall blocks", () => {
    const url = absoluteGameAsset("/game/welcome.jpg", APP);
    expect(url.startsWith("https://")).toBe(true);
    expect(url).toContain("/__l5e/assets-v1/");
    expect(url).not.toBe(`${APP}/game/welcome.jpg`);
  });

  it("still points at the app origin so Telegram can fetch it", () => {
    expect(absoluteGameAsset("/game/welcome.jpg", `${APP}/`)).toBe(absoluteGameAsset("/game/welcome.jpg", APP));
  });
});
