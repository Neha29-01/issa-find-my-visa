# Find My Visa — redesign concept for Issa Compass

A clickable, responsive prototype of a redesigned **Find My Visa** journey, built for the Issa Compass product design assessment.

**Live prototype:** `https://<your-github-username>.github.io/issa-find-my-visa/`

## What it shows

1. **Three ways in** — describe your situation in your own words, explore visas by goal, or check a visa you already know.
2. **"Here's what we understood"** — free text becomes editable facts; gaps and out-of-scope places (like "Paris") are flagged instead of guessed.
3. **Only the missing questions** — passport, where you are now, current visa, goals (multi-select) and savings in your own currency.
4. **Results grouped by what you need to do** — keep, add, switch, new visa or not yet — with plain-language names, reasons from your own answers, a met / not-met checklist, where to apply and total price.
5. **One clear next step** — start an application (DIY or Full Service for the DTV), book a free advisor call with your answers attached, or email the result without an account.

## Try these scenarios

Use **"Prototype: try a scenario"** (bottom-left on desktop, top-right on mobile):

- **Priya** — in Thailand on a dependent visa, wants to work for a Thai company → "You may not need a new visa".
- **Arjun** — Indian freelancer in Mumbai → DTV, or "not yet" with a savings plan.
- **Out of scope** — "live in Paris" → caught on the confirmation screen.
- **Margaret** — 62, British, retiring to Chiang Mai → retirement visa.

## Notes

- Static HTML, CSS and JavaScript. No build step, no tracking, nothing is submitted.
- The free-text "understanding" is a simple keyword stand-in for Issa's AI.
- Visa rules are simplified. Savings limits (400k / 500k / 800k THB) follow Issa's own quiz. Prices marked "example" are placeholders.
- Brand colours sampled from issacompass.com. Photos from Unsplash (credited in the footer).

## Publish on GitHub Pages

1. Create a new public repository named `issa-find-my-visa`.
2. Upload `index.html`, `styles.css`, `app.js`, `README.md` and `.nojekyll`.
3. Settings → Pages → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
4. After about a minute the site is live at the URL above.

## Measurement plan

Every key action calls `track()`, which pushes an event to `window.dataLayer` (ready for GTM, Segment or PostHog). Add `?debug` to the URL to see the events in the console.

| Metric | What it tells Issa | Events |
|---|---|---|
| **Quiz completion rate** | Do people get to an answer? | `describe_submit` → `result_view` |
| **Understanding friction** | Did the AI read them right? | `fact_edit` per `describe_submit`; `describe_unclear` when nothing could be read |
| **Primary conversion** | Result → paid application or booked call | `result_view` → `cta_click` (`start_application` / `advisor`) → `advisor_booked` |
| **Lead capture** | Every finisher can leave contact details before results; users not ready yet stay reachable | `lead_captured` (with `help` level and `source`), `help_chosen`, `save_open` → `email_saved` |
| **Self-serve learning** | Plain-language visa info reduces "what is LTR?" support load | `visa_panel_open`, `visa_detail_view` |
| **Outcome mix** | Which visas and segments the funnel produces | `result_view.outcome`, `.visa`, `.passport` |

Guardrail: advisor calls that end in "not eligible" should fall as more users self-qualify before booking.

## Accessibility

All screens are checked automatically:
- text contrast is at least 4.5:1
- text is at least 14px
- interactive targets are at least 44px tall
- each view has one H1
- `prefers-reduced-motion` is respected
