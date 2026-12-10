import { createFileRoute } from "@tanstack/react-router";
import { absoluteGameAsset } from "@/lib/game-assets";

export const Route = createFileRoute("/api/public/tonconnect-manifest.json")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const origin = new URL(request.url).origin;
        return Response.json(
          { url: origin, name: "TALON", iconUrl: absoluteGameAsset("/game/talon-icon.png", origin) },
          { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" } },
        );
      },
    },
  },
});