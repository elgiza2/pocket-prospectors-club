import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const state = vi.hoisted(() => ({ connected: false, chain: "-239", mode: "connect", events: [] as string[], status: undefined as ((w: object | null) => void) | undefined, modal: undefined as ((s: { status: string }) => void) | undefined, send: vi.fn(), disconnect: vi.fn() }));
vi.mock("@tonconnect/ui", () => ({ TonConnectUI: class {
  connectionRestored = Promise.resolve();
  get connected() { return state.connected; }
  get account() { return state.connected ? { address: `0:${"a".repeat(64)}`, chain: state.chain } : null; }
  onStatusChange(cb: (w: object | null) => void) { state.events.push("status"); state.status = cb; return vi.fn(); }
  onModalStateChange(cb: (s: { status: string }) => void) { state.events.push("modal"); state.modal = cb; return vi.fn(); }
  async openModal() { state.events.push("open"); if (state.mode === "connect") { state.connected = true; state.status?.({}); } else if (state.mode === "close") { state.modal?.({ status: "closed" }); } else throw new Error("Unable to open wallet"); }
  async disconnect() { state.disconnect(); state.connected = false; }
  sendTransaction = state.send;
} }));
vi.mock("@tonconnect/sdk", () => ({ CHAIN: { MAINNET: "-239", TESTNET: "-3" }, toUserFriendlyAddress: () => "friendly-mainnet-address" }));
beforeEach(() => { vi.resetModules(); vi.clearAllMocks(); state.connected = false; state.chain = "-239"; state.mode = "connect"; state.events = []; });
afterEach(() => vi.useRealTimers());
describe("TON wallet connection", () => {
  it("subscribes before opening so a fast connection is not missed", async () => {
    const { connectTonWallet } = await import("@/lib/tonconnect");
    expect(await connectTonWallet("SilverStallionBot")).toBe("friendly-mainnet-address");
    expect(state.events).toEqual(["status", "modal", "open"]);
  });
  it("rejects a quick close instead of leaving the connect button busy", async () => {
    state.mode = "close";
    const { connectTonWallet } = await import("@/lib/tonconnect");
    await expect(connectTonWallet("SilverStallionBot")).rejects.toThrow("Wallet not connected");
  });
  it("surfaces an opening failure", async () => {
    state.mode = "error";
    const { connectTonWallet } = await import("@/lib/tonconnect");
    await expect(connectTonWallet(null)).rejects.toThrow("Unable to open wallet");
  });
  it("restores a wallet without opening the connection picker", async () => {
    state.connected = true;
    const { restoreTonWallet } = await import("@/lib/tonconnect");
    expect(await restoreTonWallet(null)).toBe("friendly-mainnet-address");
    expect(state.events).toEqual([]);
  });
  it("disconnects the old wallet when Change is tapped", async () => {
    state.connected = true;
    const { connectTonWallet } = await import("@/lib/tonconnect");
    await connectTonWallet(null, true);
    expect(state.disconnect).toHaveBeenCalledTimes(1);
  });
  it("never sends a purchase on testnet", async () => {
    state.chain = "-3";
    const { payWithTonConnect } = await import("@/lib/tonconnect");
    await expect(payWithTonConnect({ id: "id", memo: "TLN-ABCDEFGH", amountGram: 0.05, nano: "50000000", address: "recipient", payload: "memo-payload", label: "fee" }, null)).rejects.toThrow("mainnet");
    expect(state.send).not.toHaveBeenCalled();
  });
});
