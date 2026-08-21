# findingnaemo.com

One-page site for **NAEMO** (네모) — culture in a box. Plain HTML/CSS/JS, no build step,
no dependencies. Served by GitHub Pages from the `main` branch.

## Editing

| What | Where |
|---|---|
| All copy | `index.html` — open it, change the text, save |
| Colours, type, spacing | `assets/css/site.css` — tokens are in `:root` at the top |
| Photos | `assets/img/` — drop in a replacement with the same filename |
| Behaviour | `assets/js/site.js` — ~50 lines |

To preview locally:

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

Push to `main` and the live site updates in about a minute.

## Design

Colours and typefaces are taken from the NAEMO pitch deck, not invented:

- `#E2DFD2` cream · `#000000` black · `#303A31` pine · `#8F3733` / `#253179` packaging red & indigo
- **Roboto Mono** for display and labels, **Inter** for body copy (both loaded from Google Fonts)

Photography is extracted from the deck. Images are WebP; `og-cover.jpg` stays JPEG for
social-preview compatibility.

## Known TODOs

Search the source for `TODO` — there are three, each with a comment explaining the fix.

1. **The notify form is inert.** `index.html` → `#notify-form`. There is no endpoint, and the
   input has no `name` attribute, so submitted addresses are **discarded, not stored**. The page
   still says "we'll be in touch". Wire this up before the site gets real traffic: set
   `action`/`method` on the form, give the input a `name`, and delete the submit handler in
   `assets/js/site.js`.
2. **Team bios** all read "Bio coming soon." The deck's bios were lorem ipsum.
3. **Tony's Trivia** description is a placeholder — the deck had lorem ipsum for this game.

## Deployment

GitHub Pages serves `main` at the repo root. `CNAME` claims the custom domain; `.nojekyll`
skips Jekyll processing.

DNS lives at **Cloudflare** and is already correct:

- Apex `findingnaemo.com` → `185.199.108.153`, `.109`, `.110`, `.111` (GitHub Pages)
- Those records must stay **DNS-only (grey cloud)**. Turning on the Cloudflare proxy breaks
  GitHub's certificate renewal.
- `www.findingnaemo.com` has no record. To add it, create a Cloudflare CNAME
  `www` → `daeyi.github.io`, then set the same custom domain in the repo's Pages settings.
