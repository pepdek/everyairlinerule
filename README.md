# EveryAirlineRule.com

    npm install
    npm run dev            # http://localhost:3000
    npm run build && npm start
    npm test               # in a second terminal: crawls every page and Markdown twin

## Deploy (Cloudflare Workers)
- Workers Builds: build command `npm run cf:build`, deploy command `npx wrangler deploy`.
- Or from your machine: `npm run deploy`.
- `NEXT_PUBLIC_*` values are read at build time (set them as build variables). `STRIPE_SECRET_KEY` is a runtime secret.

## Edit rules
Change `scripts/build-data.py`, then `npm run data`. Do not hand-edit `data/rules.json`.

## Turn on payments
1. Create a $19 one-time Stripe Payment Link.
2. Set its after-payment redirect to `https://YOURDOMAIN/claim-pack?session_id={CHECKOUT_SESSION_ID}`.
3. Set `NEXT_PUBLIC_STRIPE_PAYMENT_LINK` and `STRIPE_SECRET_KEY` (see `.env.example`) and rebuild.

Without the link, the site runs in free preview mode.

## Limits of the paywall
The server confirms the Stripe session was paid $19. A buyer can share their link, and the letter
templates ship in the browser code, so a technical user can get them without paying.

## Routes added beyond the spec
`/for/[slug]` (the 15 "Who it's for" footer links needed pages), `/sources`, `/disclaimer`.

Read `CORRECTIONS.md` before changing any number.
