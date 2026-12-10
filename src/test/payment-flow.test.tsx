import type { ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PaymentProvider, usePay } from "@/components/game/payment";
import { checkPayment, saveConnectedWallet, startPayment } from "@/lib/game.functions";
import { payWithTonConnect } from "@/lib/tonconnect";
import { STATE_KEY } from "@/lib/game/use-game";
import type { PaymentKind } from "@/lib/game/types";

vi.mock("@/lib/game.functions", () => ({ startPayment: vi.fn(), checkPayment: vi.fn(), saveConnectedWallet: vi.fn() }));
vi.mock("@/lib/tonconnect", () => ({ payWithTonConnect: vi.fn() }));
vi.mock("@/components/ui/drawer", () => ({
  Drawer: ({ children, open, onOpenChange }: { children: ReactNode; open: boolean; onOpenChange: (v: boolean) => void }) => open ? <div><button onClick={() => onOpenChange(false)}>Close payment</button>{children}</div> : null,
  DrawerContent: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  DrawerTitle: ({ children }: { children: ReactNode }) => <h2>{children}</h2>,
  DrawerDescription: ({ children }: { children: ReactNode }) => <p>{children}</p>,
}));
const paid = vi.fn();
const intent = { id: "ca52a559-fbf6-4f78-800b-4b44c223fd2d", memo: "TLN-ABCDEFGH", amountGram: 0.05, nano: "50000000", address: "UQBsqs-a8fVKoo-4qMSupT3GqG0CaGO2miO515gzhWD6DwqO", payload: "payload", label: "Upgrade" };
function Buy({ kind }: { kind: PaymentKind }) {
  const pay = usePay();
  return <button onClick={() => pay({ kind, item: kind === "withdraw_fee" ? null : "1", title: "Upgrade", onPaid: paid })}>Buy</button>;
}
function setup(kind: PaymentKind = "server", demo = false) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  qc.setQueryData(STATE_KEY, { demo, settings: { botUsername: "SilverStallionBot" } });
  return render(<QueryClientProvider client={qc}><PaymentProvider><Buy kind={kind} /></PaymentProvider></QueryClientProvider>);
}
async function click(name: string) { await act(async () => { fireEvent.click(screen.getByRole("button", { name })); }); }
beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
  vi.mocked(startPayment).mockResolvedValue(intent);
  vi.mocked(payWithTonConnect).mockResolvedValue("connected-address");
  vi.mocked(saveConnectedWallet).mockResolvedValue({ address: "connected-address" });
  vi.mocked(checkPayment).mockResolvedValue({ status: "pending" });
});
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe("payment controls", () => {
  it.each<PaymentKind>(["server", "flash", "crew", "pass", "storage", "withdraw_fee"])("creates and sends the exact %s intent", async (kind) => {
    setup(kind);
    await click("Buy");
    expect(startPayment).toHaveBeenCalledWith({ data: { kind, item: kind === "withdraw_fee" ? null : "1" } });
    await click("Connect wallet & pay");
    expect(payWithTonConnect).toHaveBeenCalledExactlyOnceWith(intent, "SilverStallionBot");
    expect(paid).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Payment submitted" })).toBeDisabled();
  });
  it("keeps browser preview read-only", async () => {
    setup("server", true);
    await click("Buy");
    expect(startPayment).not.toHaveBeenCalled();
  });
  it("ignores repeated taps while creating the same payment", async () => {
    setup();
    await act(async () => {
      const button = screen.getByRole("button", { name: "Buy" });
      fireEvent.click(button);
      fireEvent.click(button);
    });
    expect(startPayment).toHaveBeenCalledTimes(1);
  });
  it("allows another attempt after wallet cancellation", async () => {
    vi.mocked(payWithTonConnect).mockRejectedValueOnce(new Error("User rejected"));
    setup(); await click("Buy"); await click("Connect wallet & pay");
    expect(screen.getByRole("button", { name: "Connect wallet & pay" })).toBeEnabled();
    expect(checkPayment).not.toHaveBeenCalled();
    await click("Connect wallet & pay");
    expect(payWithTonConnect).toHaveBeenCalledTimes(2);
  });
  it("rechecks a slow payment without sending a second transfer", async () => {
    setup(); await click("Buy"); await click("Connect wallet & pay");
    await act(async () => { await vi.advanceTimersByTimeAsync(180000); });
    expect(checkPayment).toHaveBeenCalledTimes(36);
    expect(screen.getByRole("button", { name: "Check payment" })).toBeEnabled();
    vi.mocked(checkPayment).mockResolvedValue({ status: "paid" });
    await click("Check payment");
    expect(paid).toHaveBeenCalledExactlyOnceWith(intent);
    expect(payWithTonConnect).toHaveBeenCalledTimes(1);
  });
  it("does not reopen a payment closed before its intent arrives", async () => {
    let resolve: ((value: typeof intent) => void) | undefined;
    vi.mocked(startPayment).mockImplementation(() => new Promise((r) => { resolve = r; }));
    setup(); await click("Buy"); await click("Close payment");
    await act(async () => { resolve?.(intent); });
    expect(screen.queryByRole("button", { name: "Connect wallet & pay" })).toBeNull();
  });
  it("closes a failed intent and lets the buyer retry", async () => {
    vi.mocked(startPayment).mockRejectedValueOnce(new Error("Unavailable"));
    setup(); await click("Buy");
    expect(screen.queryByRole("button", { name: "Close payment" })).toBeNull();
    await click("Buy");
    expect(screen.getByRole("button", { name: "Connect wallet & pay" })).toBeEnabled();
  });
  it("never confirms a provider failure as a paid purchase", async () => {
    vi.mocked(checkPayment).mockRejectedValue(new Error("TON unavailable"));
    setup(); await click("Buy"); await click("Connect wallet & pay");
    await act(async () => { await vi.advanceTimersByTimeAsync(180000); });
    await click("Check payment");
    expect(paid).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Check payment" })).toBeEnabled();
    expect(payWithTonConnect).toHaveBeenCalledTimes(1);
  });
});
