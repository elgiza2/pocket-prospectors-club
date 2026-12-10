import { createFileRoute } from "@tanstack/react-router";
import { bundledGameAsset } from "@/lib/game-assets";

// Keep source image URLs working for bot messages and persisted catalog rows.
export const Route = createFileRoute("/game/$")({
  server: {
    handlers: {
      GET: ({ params }) => {
        const asset = bundledGameAsset(`/game/${params._splat ?? ""}`);
        if (!asset) return new Response("Not found", { status: 404 });
        return new Response(null, {
          status: 302,
          headers: { Location: asset, "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});