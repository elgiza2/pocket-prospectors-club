import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
const m = vi.hoisted(() => ({ pending: [] as Array<Record<string, unknown>>, used: false, rpc: vi.fn(), eq: vi.fn() }));
vi.mock("@/lib/db.server", () => ({
  getSettings: vi.fn(async () => ({ pay_address: "owner-wallet" })),
  getConfig: vi.fn(async () => null),
  num: (v: unknown) => Number(v ?? 0),
  rpc: m.rpc,
  db: () => ({ from: (table: string) => {
    const q = { select: () => q, eq: (key: string, value: unknown) => { m.eq(key, value); return q; }, gte: () => q, order: () => q, limit: () => q, in: () => q,
      maybeSingle: async () => ({ data: m.used ? { id: "other-payment" } : null }),
      single: async () => ({ data: { first_name: "Miner" } }),
      or: () => q,
      then: (resolve: (v: unknown) => unknown) => Promise.resolve({ data: table === "tln_payments" ? m.pending : [], error: null }).then(resolve),
    };
    return q;
  } }),
}));
vi.mock("@/lib/game.server", () => ({ SUPER_ADMINS: ["hassawy"] }));
vi.mock("@/lib/telegram.server", () => ({ escapeHtml: (v: string) => v, tgApi: vi.fn(async () => ({})) }));
import { verifyPending } from "@/lib/payments.server";
beforeEach(() => {
  vi.clearAllMocks();
  m.used = false;
  m.pending = [{ id: "payment-1", memo: "TLN-ABCDEFGH", amount_gram: 0.05, tg_id: 42, kind: "withdraw_fee" }];
  m.rpc.mockResolvedValue({ ok: true, already: false });
});
afterEach(() => vi.unstubAllGlobals());
function transaction(overrides: Record<string, unknown> = {}) {
  return { hash: "tx-1", success: true, in_msg: { value: 50000000, source: { address: "payer" }, decoded_body: { text: "TLN-ABCDEFGH" } }, ...overrides };
}
function incoming(txs: unknown[]) { vi.stubGlobal("fetch", vi.fn(async () => Response.json({ transactions: txs }))); }
describe("on-chain payment verification", () => {
  it("fulfills a matching incoming payment only after chain success", async () => {
    incoming([transaction()]);
    expect(await verifyPending(["payment-1"])).toHaveLength(1);
    expect(m.eq).toHaveBeenCalledWith("status", "pending");
    expect(m.rpc).toHaveBeenCalledExactlyOnceWith("tln_fulfill_payment", { _pid: "payment-1", _tx: "tx-1", _sender: "payer" });
  });
  it.each([
    transaction({ success: false }),
    transaction({ in_msg: { value: 50000000, decoded_body: { text: "OTHER-MEMO" } } }),
    transaction({ in_msg: { value: 10000000, decoded_body: { text: "TLN-ABCDEFGH" } } }),
  ])("never fulfills failed, unrelated or insufficient transfers", async (tx) => {
    incoming([tx]);
    expect(await verifyPending()).toEqual([]);
    expect(m.rpc).not.toHaveBeenCalled();
  });
  it("does not reuse a transaction already credited elsewhere", async () => {
    m.used = true; incoming([transaction()]);
    expect(await verifyPending()).toEqual([]);
    expect(m.rpc).not.toHaveBeenCalled();
  });
  it("does not grant an already settled payment twice", async () => {
    m.rpc.mockResolvedValue({ ok: true, already: true }); incoming([transaction()]);
    expect(await verifyPending()).toEqual([]);
    expect(m.rpc).toHaveBeenCalledTimes(1);
  });
  it("returns a provider failure rather than silently treating it as pending", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("Temporarily unavailable", { status: 503 })));
    await expect(verifyPending()).rejects.toThrow("TON lookup failed [503]: Temporarily unavailable");
    expect(m.rpc).not.toHaveBeenCalled();
  });
});
