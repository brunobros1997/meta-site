<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the landing page as one anchor-navigated index route with reusable brand and quotation controls; it is a focused, static commercial experience.
- Keep all business contact fields in `src/lib/site-config.ts`; all quotation controls must use its shared WhatsApp URL builder and show an honest dialog when no number exists.
- Keep industrial styles and visual tokens in the global stylesheet; use the shared Button industrial variants for calls to action.
- Keep illustrative media separate from business claims, with visible image disclaimers; replace them with verified business photography when provided.
