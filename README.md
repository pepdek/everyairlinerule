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
Letter and reply wording lives in `lib/server/` and is sent by `/api/pack` only for a paid $19 session.
A buyer can still share their link. If this repository is public, anyone can read the wording here.

## Routes added beyond the spec
`/for/[slug]` (the 15 "Who it's for" footer links needed pages), `/sources`, `/disclaimer`.

Read `CORRECTIONS.md` before changing any number.

## Build variables and secrets
- `NEXT_PUBLIC_GA_ID`: GA4 measurement id (build variable). No analytics without it.
- `NEXT_PUBLIC_AIRHELP_LINK`: AirHelp affiliate link (build variable). EU/UK results show the $19 pack until set.
- `NEXT_PUBLIC_CONTACT_EMAIL`: licensing contact shown on /license (build variable).
- `API_KEYS`: comma-separated license keys for /api/v1/airlines (secret).

Agent endpoints: /agent, /mcp, /api/v1/{rules,check,airlines}.
