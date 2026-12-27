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

## Odden Web site
- Home is one page of sections (`src/components/site/`, composed in `src/routes/index.tsx`) reached by `<Link to="/" hash>`; each portfolio project has its own page at `src/routes/projetos.$slug.tsx`. Why: sections share one landing page, projects need shareable detail pages.
- Portfolio content lives only in `src/lib/projects.ts`, with screenshots under `public/projetos/<slug>/` named `desktop-N.webp` / `mobile-N.webp`. Why: the owner adds projects and photos by dropping files and editing one list.
- Every quote button is `QuoteLink` (`src/components/site/shared.tsx`), which opens `siteConfig.instagramDmUrl` and copies a ready message. Why: quotes are handled in Instagram DMs, which cannot be pre-filled.
- Contact channels (WhatsApp number, Instagram URL) and nav links come from `src/lib/site-config.ts`; never hard-code them in components. Why: they are filled in later by the owner.
- The contact form submits through `submitContact` (`src/lib/contact.functions.ts`), which stores the row in `contact_submissions` with the service-role client and then calls `notifyOwner`. Why: visitors must never read submissions, and every lead must be stored before any email.
