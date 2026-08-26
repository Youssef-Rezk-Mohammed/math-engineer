# المهندس في الرياضيات — Math Engineer Platform (MVP)

Static, RTL, Arabic math-teacher platform for **أ. رزق العسكري / Rezk Elaskary**.

Mirrors the proven structure of ahmed-elgohary.com, adapted for **math** and all three
secondary grades (أولى / تانية / تالتة ثانوي).

## Pages / sections (Phase 1 — public MVP)
- Header + topbar (nav, search, dark/light toggle, login/register)
- Hero with teacher name + tagline
- About the platform
- Course catalog (cards: grade, title, price in جنيهاً + discount, free badge)
- "Why join" 6-feature grid
- Grade-year cards (1st / 2nd / 3rd secondary)
- Honor board (diamond / gold / silver tiers)
- Contact form (front-end only) + footer with social links

## How to edit content
All course and honor-board data lives in `script.js` at the top (`COURSES` and `HONOR`
arrays). Edit those arrays — no build step needed.

## Run locally
```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy
Static site → Cloudflare Pages (free, no card). Connect the GitHub repo and set:
- Build command: *(none)*
- Output directory: `/` (root)

## Roadmap
- **Phase 2:** Student login + gated video courses + progress tracking (needs a backend)
- **Phase 3:** Payments/subscriptions + teacher admin to upload lectures
