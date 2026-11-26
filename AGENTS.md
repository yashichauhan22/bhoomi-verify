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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- The landing page is one route (`src/routes/index.tsx`) composed of section components in `src/components/landing/`, with copy data in `content.ts` — the brief asked for a single scrolling page with in-page anchors.
- Brand name and taglines come only from `src/lib/brand.ts` so a rename touches one file.
- Colors, risk-category tones and fonts are tokens in `src/styles.css`; components use those tokens, never raw color utilities.
- Images come only from `src/components/landing/media.ts` (files in `public/images/`) and render through `<Photo>`, so every image shares one ratio, radius and hover treatment. To use real photography, replace the file and the `src`; nothing else changes.
- Motion is CSS-first (see the Motion block in `styles.css`) with small hooks in `src/hooks/` (`use-in-view`, `use-scroll-var`, `use-reduced-motion`). Animate only `transform`/`opacity`, gate looping animations to the viewport, and add any new animation to the `prefers-reduced-motion` block.
- Don't put `transition-*` utilities on an element whose enter animation is `.reveal` without checking hover still works: reveals are keyframe-driven specifically so card hover transitions (`translate`, `box-shadow`) stay independent.
