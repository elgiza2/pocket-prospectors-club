import { afterEach, describe, expect, it, vi } from "vitest";
import { adsReady, ownAdZone, preloadInApp, showRewardedAd } from "@/lib/ads";

describe("ads run only on the owner's own ad zone", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("refuses the imported project's zone, whose earnings go to someone else", async () => {
    const provider = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("show_12319491", provider);
    expect(ownAdZone("12319491")).toBeNull();
    expect(adsReady("12319491")).toBe(false);
    preloadInApp("12319491");
    await expect(showRewardedAd("12319491")).rejects.toThrow("Ads aren't set up yet");
    expect(provider).not.toHaveBeenCalled();
  });

  it("stays off while no zone is saved", async () => {
    expect(ownAdZone("")).toBeNull();
    await expect(showRewardedAd("")).rejects.toThrow("Ads aren't set up yet");
  });

  it("shows a rewarded ad on the owner's zone", async () => {
    const provider = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("show_7654321", provider);
    await showRewardedAd("7654321");
    expect(provider).toHaveBeenCalledTimes(1);
  });
});
