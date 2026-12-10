<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Imported TALON architecture
- Keep the TanStack file router and pinned platform versions; source pages map to real file routes.
- Preserve Telegram signed initData authentication and server-only tln_* access; browser preview must not mutate real balances.
- Keep imported media in CDN asset pointers with a legacy /game/* compatibility route so stored image paths remain valid.
- Use the AI Gateway SDK only in server modules and preserve the source models for channel posts.
- Authenticate the scheduler with the managed cron verifier before data changes or provider calls.
- Never redirect the production Telegram bot or schedule to this project until the owner is ready to cut over.

- Ads load only for the owner's saved ad zone via ownAdZone(); a blank or imported zone keeps the SDK unloaded and claims ad-free, so earnings never go to a third party.

- Resolve all legacy crew image paths through the shared character asset map and render replacement character artwork in natural colors so every page stays consistent without changing crew IDs or bonuses.

- Resolve all app illustrations and token display art through the horse asset catalog while keeping currency amounts and payment logic unchanged.

- Use the shared horse asset map for page logos and transparent crew art; keep notification recipients and production bot cutover owner-approved.

- Apply the shared app-bg utility to all full-page views, using CDN-backed artwork to keep the visual background consistent.
- Keep the burning logo in APP_LOGO separate from currency artwork so logo changes never alter currency presentation or values.
- Render decorative horse flights in the shared game shell, ignoring pointer events and disabling motion for reduced-motion users.
- Build bot/referral URLs through the shared app-links helpers and serve the TON manifest under /api/public/ so external wallets bypass the preview authentication wall.
- Keep payment attempts generation-scoped, check confirmation serially, and retry verification rather than resending a submitted transfer; this prevents duplicate charges and stale dialog updates.
- Gate the player shell once per app opening with a welcome screen using the loaded player name, keeping navigation and refreshed balances from replaying it.
