# CHAMPIONS

**36 CLUBS. ONE CHAMPION. ONCHAIN.** — championsol.fun

An independent onchain football community project. One ecosystem token
(`$CHAMP`) and 36 club tokens. Every six hours, creator fees are claimed, split
50/50, and half buys and burns `$CHAMP` while half funds the treasury.

> CHAMPIONS is an independent community project and is not affiliated with,
> endorsed by, or sponsored by UEFA or any football club.

---

## Deploying (GitHub → Netlify)

1. Create a repo on github.com and upload this folder (the web uploader takes a
   whole folder — no terminal needed). `node_modules` and `.next` are already
   excluded by `.gitignore`.
2. Netlify → **Add new site → Import an existing project** → pick the repo.
3. Leave the build settings alone. `netlify.toml` already supplies them:
   Netlify detects Next.js and wires the OpenNext adapter itself.
4. Site environment → add `NEXT_PUBLIC_SITE_URL=https://championsol.fun`.
5. **Domain management → Add a domain you already own** → `championsol.fun`.

Every later push rebuilds and redeploys on its own.

### DNS at Namecheap (external DNS)

Delete the two parking records first — the `URL Redirect Record` on `@` and the
`CNAME` on `www` — then add:

| Type | Host | Value | TTL |
| --- | --- | --- | --- |
| ALIAS Record | `@` | `apex-loadbalancer.netlify.com` | 1 min |
| CNAME Record | `www` | the `<site>.netlify.app` Netlify shows you | 1 min |

An apex domain cannot take a CNAME, which is why it gets an ALIAS. Only use the
A record `75.2.60.5` if ALIAS is unavailable.

---

## The site

| Route | What it is |
| --- | --- |
| `/` | Hero, next-burn countdown, counters, the 50/50 mechanism, season matrix, all 36 clubs by pot |
| `/clubs` | The onchain table, ranked by 24h volume, plus the pot grids |
| `/club/[slug]` | Market stats, contract address with one-tap copy, buy, explorer |
| `/proof` | Burn history with swap/burn/treasury signatures. Empty and honest until the first cycle |
| `/treasury` | Wallet, what the 50% buys, and what it does not promise |
| `/about` | The idea, the mechanism, independence and risk |
| `/api/stats` `/api/clubs` `/api/clubs/[id]` `/api/burns` | JSON, 60s cache |

Commands, if you ever want them:

| Command | What it does |
| --- | --- |
| `pnpm install` | Workspace install (pnpm — npm cannot resolve `workspace:*`) |
| `pnpm dev` | Local site on :3000 |
| `pnpm build` | Production build — 47 prerendered pages |
| `pnpm validate` | **Config guard. Run before every deploy.** |

---

## The two files you live in

**`packages/config/src/clubs.ts`** — every club. Names, tickers, pots, colours,
token addresses, links, flags, status, order. Nothing in the frontend hardcodes
a club, so a result night is a commit to this file, not a code change.

**`packages/config/src/branding.ts`** — the project's whole IP posture: the
disclaimer, the risk statement, the forbidden-terms list, and the
`useLogoFiles` switch.

### Going live with the tokens

1. Deploy a token, paste its address into `clubs.ts`, set `flags.tokenLive` and
   `links.buy`.
2. `pnpm validate` — it refuses to ship a live flag with no address.
3. Market cap and 24h change appear on the next request. Nothing else changes:
   the card swaps its city/status slots for the market figures by itself.

---

## Club logos

Drop files into `apps/web/public/crests/`, named after each club's `id`:

    galatasaray.svg   real-madrid.svg   bodo-glimt.svg

Then set `useLogoFiles: true` in `branding.ts`. One switch, all 36.

Clubs whose file is missing keep their generated mark, so logos can go in one
at a time and a missing file never shows a broken image. Until the switch is
flipped, every club shows a mark built from its real colours and kit pattern —
halves for Galatasaray, stripes for Barcelona, a sash for Paris.

Club names are used nominatively, to say which club a community is backing.

---

## Rules the code enforces so you don't have to remember them

**A paid DEX profile is cosmetic.** `isTradeable()` deliberately ignores
`dexPaid`. A club without a paid profile is fully live and fully tradeable; the
only difference is a badge that isn't there. One function, so it cannot drift
back into the UI as a dimmed card six weeks from now.

**Money is integer base units.** `bigint` lamports throughout. The 50/50 split
is exact and the remainder on an odd amount goes to treasury — buyback is the
number published and burned against, so it must never round up past what was
actually allocated.

**The reserve is invisible to the split.** `computeAllocatable()` only ever
receives the amount that arrived in *this* claim, never a wallet balance.
Splitting the balance would re-split the permanent 0.05 SOL gas reserve every
cycle and drain it within a few runs — while looking perfectly healthy in
testing. The reserve cannot be spent because the function that spends cannot
see it.

**No number is invented.** Counters, market stats and the countdown each carry
an explicit state. When data is missing the UI shows a dash and says why. The
countdown renders "Paused" rather than counting down to an event that is not
coming.

**A completed cycle must carry proof.** The ledger schema makes it impossible
to hold a `COMPLETED` cycle without all three transaction signatures.

---

## Next

**Phase 5 — the worker.** Before it: launch one test token, confirm it deploys
in creator-fee mode (not Cashback Coins — that choice is locked forever), claim
a real fee from it, and check whether pump.fun lets the fee-claim authority be
delegated to a separate wallet. Those three answers shape the worker.
