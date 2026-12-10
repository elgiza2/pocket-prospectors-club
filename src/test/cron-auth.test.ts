import { afterEach, describe, expect, it, vi } from "vitest";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

afterEach(() => vi.unstubAllEnvs());

describe("scheduler caller verification", () => {
  it("rejects callers without the scheduler credential", async () => {
    vi.stubEnv("LOVABLE_CRON_SECRET", "test-scheduler-credential");
    const denied = await authenticateCronRequest(new Request("https://example.test/api/public/cron"));
    expect(denied?.status).toBe(401);
  });

  it("rejects an incorrect scheduler credential", async () => {
    vi.stubEnv("LOVABLE_CRON_SECRET", "test-scheduler-credential");
    vi.stubEnv("LOVABLE_CRON_SECRET_PREVIOUS", "");
    const denied = await authenticateCronRequest(new Request("https://example.test/api/public/cron", { headers: { Authorization: "Bearer wrong" } }));
    expect(denied?.status).toBe(401);
  });

  it("allows the verified scheduler", async () => {
    vi.stubEnv("LOVABLE_CRON_SECRET", "test-scheduler-credential");
    const denied = await authenticateCronRequest(new Request("https://example.test/api/public/cron", { headers: { Authorization: "Bearer test-scheduler-credential" } }));
    expect(denied).toBeNull();
  });
});