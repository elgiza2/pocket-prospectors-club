import { createFileRoute } from "@tanstack/react-router";
import { authenticateCronRequest } from "@/integrations/supabase/cron-auth";

// Authenticate the scheduler before any database work or provider spending.
async function tick(request: Request) {
  const denied = await authenticateCronRequest(request);
  if (denied) return denied;
  const { runTick } = await import("@/lib/jobs.server");
  const origin = new URL(request.url).origin;
  const result = await runTick({ origin, budgetMs: 50_000, allowPosts: true });
  if (result["payments_error"] || result["contest_error"] || result["post_error"]) {
    console.error("TALON scheduler job failed", result);
    return Response.json({ ok: false, error: "Scheduler job failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}

export const Route = createFileRoute("/api/public/cron")({
  server: {
    handlers: {
      GET: ({ request }) => tick(request),
      POST: ({ request }) => tick(request),
    },
  },
});
