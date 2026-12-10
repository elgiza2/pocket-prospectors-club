import { afterEach, describe, expect, it, vi } from "vitest";
import { botLink, externalLink, inviteLink, TON_MANIFEST_PATH } from "@/lib/app-links";
import { copyText, openLink } from "@/lib/telegram-webapp";

afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("app links", () => {
  it("uses the connected bot instead of an imported fallback", () => {
    expect(botLink(null)).toBe("https://t.me/SilverStallionBot");
    expect(botLink("@@OddsX_ArenaBot")).toBe("https://t.me/OddsX_ArenaBot");
  });
  it("preserves the player referral when opening the bot", () => {
    expect(inviteLink("SilverStallionBot", 5339617078)).toBe("https://t.me/SilverStallionBot?startapp=r5339617078");
    expect(() => inviteLink(null, 0)).toThrow();
  });
  it("routes Telegram aliases through the Telegram opener", () => {
    const telegramOpen = vi.fn();
    vi.stubGlobal("window", { Telegram: { WebApp: { initData: "test", openTelegramLink: telegramOpen } } });
    expect(openLink("http://telegram.me/StoneMineAppBot")).toBe(true);
    expect(telegramOpen).toHaveBeenCalledWith("https://t.me/StoneMineAppBot");
  });
  it("rejects unsafe external links before opening them", () => {
    expect(() => externalLink("javascript:alert(1)")).toThrow();
    expect(() => externalLink("https://user:password@example.com")).toThrow();
  });
  it("uses a public endpoint that wallets can fetch", () => {
    expect(TON_MANIFEST_PATH).toBe("/api/public/tonconnect-manifest.json");
  });
  it("does not report clipboard failure as success", async () => {
    vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn().mockRejectedValue(new Error("denied")) } });
    await expect(copyText("https://t.me/SilverStallionBot")).rejects.toThrow("denied");
  });
  it("copies the complete link successfully", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    await copyText("https://t.me/SilverStallionBot?startapp=r5339617078");
    expect(writeText).toHaveBeenCalledWith("https://t.me/SilverStallionBot?startapp=r5339617078");
  });
});