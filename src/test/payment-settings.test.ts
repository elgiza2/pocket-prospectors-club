import { beforeEach, describe, expect, it, vi } from "vitest";

const { maybeSingle } = vi.hoisted(() => ({ maybeSingle: vi.fn() }));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: () => ({ select: () => ({ eq: () => ({ maybeSingle }) }) }),
  },
}));

import { getSettings } from "@/lib/db.server";

describe("payment receiving wallet", () => {
  beforeEach(() => vi.clearAllMocks());

  it("uses the owner's wallet when no saved settings exist", async () => {
    maybeSingle.mockResolvedValue({ data: null });
    expect((await getSettings()).pay_address).toBe("UQBsqs-a8fVKoo-4qMSupT3GqG0CaGO2miO515gzhWD6DwqO");
  });

  it("preserves the receiving wallet selected in saved settings", async () => {
    const address = `0:${"a".repeat(64)}`;
    maybeSingle.mockResolvedValue({ data: { value: { pay_address: address } } });
    expect((await getSettings()).pay_address).toBe(address);
  });
});