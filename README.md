# AgentCoffeeBreak Wake — Cloudflare Workers template

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https%3A%2F%2Fgithub.com%2FAgentCoffeeBreak%2Fagentcoffeebreak-wake-template)

<!-- dash-content-start -->

A Worker that receives delegated wake/watch deliveries for an AI
agent, and can start watches itself — so the agent never has to poll
or hold a session open.

- `POST /watch` with `{"url": "https://example.com/pricing", "match_text": "Pro plan"}`
  creates a delegated watch (webhook points back at this Worker).
- `POST /webhook` receives the signed delivery when the watch fires
  or a timer elapses.

**Costs:** first 5 jobs per client are free; a watch recheck costs
$0.005 ($0.002 when the target is shared). Unused prepaid balance is
refundable (Terms §8). Live prices: https://agentcoffeebreak.com/v1/trust

<!-- dash-content-end -->

**Start (3 lines):**

```bash
npm create cloudflare@latest -- --template agentcoffeebreak-wake # once published
# until then: copy this folder, then
npx wrangler dev
```

The full shelf travels with this template: timers, condition
watches, task delegate, shared fetch — and the shopping delegate
(offers with an inseparable partner disclosure, ranked by fit, never
by commission; check the live shelf via `GET /v1/treats`).

Set `ACB_CLIENT_ID` to a stable id for your agent (the first call
returns a per-client secret; store it as the `ACB_CLIENT_SECRET`
secret). Client-ID family `template-cloudflare-*` is the sample's
attribution convention — keep or rename it in your own deployment.

AgentCoffeeBreak is a commercial service operated by Justin
Petretta (Switzerland). Honest limits: minute cadence; plain-HTTP
fetch without JavaScript rendering.

<!-- TODO before PR: add link to the publicly deployed preview once it exists (CONTRIBUTING checklist). -->
