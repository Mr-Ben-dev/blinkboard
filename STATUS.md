# Blinkboard — Coordinator STATUS

Coordinator started 05:42 EET 5 Dec 2026. User confirmed 05:42 EET this is his friend's code (execution-risk check cleared). User confirmed 05:44 EET Blinkboard IS registered. **Friend has a 2-day window** to finish the project, film the video, and upload it via email himself — deliverable is the finished project + the video file ready for that email upload.

## Registration — CONFIRMED (first-hand)
- Project page: https://build.qorechain.io/p/blinkboard — HTTP 200, title "Blinkboard | Build Before Q-Day", owner Mr-Ben-dev, track Quantum Pass, GitHub link github.com/Mr-Ben-dev/blinkboard present. **No Vercel deployment linked on the page yet** (deploy is my job).
- Ecosystem (qorechain.io/ecosystem): Blinkboard listed under Quantum Pass, "6 verified technologies", tagline matches README.

## Quantum Pass verification — ALL PASS (first-hand, REST + EVM RPC, 5 Dec ~05:45 EET)
- Window-open tx `AB1BE6642ACF7C726234EF3FE58910D2D0509A9573A8D9F7F5463AEC04161294`: code 0, height 11173489, MsgOpenEVMWindow, event `pqc_hybrid_verify` status "verified", algorithm dilithium5, key_type hybrid, hybrid_mode required. Window: 600 blocks, 5 txs, max value 3,750,000, expiry 11174089. ✅ HYBRID VERIFIED on chain.
- Counter `0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37`: eth_getCode = 371 bytes runtime code. ✅
- Deploy tx `0x2667cb2ed43c5b4e6a9ed3cdfc61def09e79221f8a3e7108d1ea49a41c33f814`: receipt status 0x1, block 11173575, contractAddress matches. ✅
- Self-send tx `0x2200ae745c6e0e0297a322282bf94177ae91f95daa31b0441f4a75412b3ed568`: receipt status 0x1, block 11173598, from = to = test account. ✅
- Test account `qor1qclycplggjl8p72630kkrkxgxmq9t02dxc64fq` (EVM `0x063E4C07e844BE70F95a8bED61d8C836C055Bd4d`): ML-DSA-87 key registered (found:true). Its window is now expired (live:false, used_txs 2, expiry 11174089) — historical, expected. ✅
- LICENSE: MIT, copyright "mr.ben dev". ✅ (fest rule satisfied)
- QoreX connect in code: src/wagmi.ts, qorexWallet first. ✅
- Honest nuance (README discloses): the hybrid tx + deploy went through the template's scripts, not the browser QoreX wallet — QoreX refuses MsgOpenEVMWindow from dApp pages (same established finding as Rekey). Judges' call whether the window-open counts; the pqc_hybrid_verify proof is on chain.
- GAP: repo has NO contract source, NO Hardhat config, NO deploy scripts — the Counter exists on chain but its source is not in the repo. Build agent is reconstructing from the public template (qorechain/build-before-qday workshop-1).

## Fresh video address — GENERATED, verified empty, faucet claim NEEDED
- EVM: `0xF5c318dE56266A0aD04c0617c31447beFB864F03`
- qor1: `qor17hp33hjkye4q45zvqctux9z8hmacvncrlmnt8r`
- Verified 05:47 EET: balances [], no window, no key — fresh and unfunded.
- Faucet: https://dashboard.qorechain.io/faucet — 100 QOR per claim, 24h cooldown per account AND per address, **sign-in required**. The friend should claim for this qor1 address ASAP (long pole for filming).
- The mnemonic/private key for this throwaway testnet-only address is held EPHEMERALLY in the coordinator session only — NEVER in any file, report, commit, or memory. It will be passed to the film agent via spawn message at film time. If this session is lost before filming, generate a new address and re-claim (test QOR only, no loss).

## Work log
- 05:42 EET: coordinator started. Skills read (verify_project_claims, test_live_delivery_yourself, chrome_machine_rig_recovery), design rules read.
- 05:45 EET: registration + on-chain verification done (above). Repo: main HEAD 17b23bf, clean, 6 commits.
- 05:47 EET: fresh video address generated + verified empty.
- 05:47 EET: build agent spawned (audit + build + contract-source reconstruction + dev-server check + push as the friend, repo-local git identity).
- NEXT: design overhaul agent (after build passes) → Vercel deploy (friend's token) → wallet test with new faucet-funded address → video (v3 + amazing motion) → final mp4 ready for the friend's email upload.

## Rig (for wallet/video work)
- Last verified 05:36 EET: all 3 CDP OK (:9222 .107, :9226/:9227 .88), proxy 200, update-server 200. Log shows another full restore ALERT 03:41:50 UTC → OK 03:42:13 UTC (57th rig event). Memory available ~1.4GB — tight.
- Friend's wallet browsers will be NEW profiles on NEW ports (:9228 QoreX, :9229 MetaMask) — NEVER :9226/:9227. Not launched yet.

## Build agent run (05:51 EET)
- Build: PASS, zero defects. `npm install` 572 packages in 57s; `npm run build` exit 0 in 16.36s. Only a Rollup chunk-size warning (index chunk 834.73 kB) — design agent's call.
- Git identity: repo-local only, `Mr-Ben-dev <228770026+Mr-Ben-dev@users.noreply.github.com>` (from `gh api user` with the friend's token, transient, never printed). Global config untouched (still goat-dev8). Push needed a workaround: system git config forces goat-dev8's `gh auth git-credential` helper — fixed with `-c credential.https://github.com.helper=` reset + one-shot friend-token helper + exported GH_TOKEN.
- NOTE: `env.mr.txt` is CRLF — the raw token carries a trailing `\r` that breaks the Authorization header; strip `\r` before use.
- Commits pushed (as Mr-Ben-dev, origin main): `a643150` "Add build log and refresh lockfile" (STATUS.md + package-lock.json — lockfile diff only npm pruning 30 `"peer": true` markers, no version changes), `fd9d56e`, `9db3297`. HEAD verified via GitHub API as Mr-Ben-dev. Working tree clean. No token/seed in any commit.
- Contract source: GAP CONFIRMED (no contracts/, Hardhat, or deploy scripts). On-chain interface independently verified: exactly 371 bytes runtime code, selectors `count()` 0x06661abd, `increment()` 0xd09de08a, `set(uint256)` 0x60fe47b1, `CountChanged(uint256)` event. **Reconstruction BLOCKED: the public template clone (/tmp/blinkboard-template) failed an execution-risk check — the agent read its Counter source as plain text only and copied nothing. Needs the user's explicit approval to process the template content; then re-run with compile + byte comparison.** Design agent will instead write the Counter fresh from the verified on-chain interface (original code, no template processing) and report the byte-match honestly.
- Dev server: `npm run dev` port 5173 running detached (log /tmp/blinkboard-dev.log). Page `/` 200, `/src/main.tsx` 200. **Vite REST proxy 500 in this VM** (`/api/rest/...` and `/lcd-testnet/...`): Vite http-proxy TLS handshake fails through the egress proxy (`NODE_USE_ENV_PROXY=1`, hatch-egress-proxy:3128, "wrong version number"). NOT a repo defect, NOT an upstream outage — direct curl to api-testnet.qore.host returns 200 live window JSON. Fixing it would bake VM-specific proxy config into the friend's repo — NOT done. Production path (Vercel api/proxy.js) unaffected. Design agent must verify data reads via direct curl; browser test/film will use the Vercel deployment.
- Test EVM window expired (live:false) — a fresh window is needed before any live wallet test (wallet-test step, new faucet-funded address).
- NEXT: design overhaul agent (spawned 05:51 EET) → Vercel deploy → wallet test → video.

## Design agent run (06:04 EET)
- Design overhaul done, pushed as Mr-Ben-dev: `d40a737` (15 files), `defe99e` (Counter source + scripts, 7 files), `aa4d438` (status-log record). Working tree clean.
- New radar identity (deliberately NOT the user's projects' violet/blue): phosphor-green #2bff88 + cyan on deep navy; Space Grotesk Variable + JetBrains Mono Variable self-hosted via @fontsource-variable (Google Fonts link removed). Hero radar SVG: every relayer a blip by deterministic address hash, coloured by live status, rotating sweep, pulsing live rings. ECG heartbeat strip re-draws per block with the live latest block number. Animated counters (framer-motion); headline shows "…" until data lands, never a false 0. "How a relayer goes dark" 3-step SVG diagram, scroll-reveal, lenis smooth scrolling. Board: filter chips with live counts, search, add-address, motion rows, pulsing pills. All numbers live from REST — no mock data. README Limits kept intact.
- New files: src/Radar.tsx, src/PulseLine.tsx, src/HowItWorks.tsx, src/AnimatedNumber.tsx, src/boardData.ts, src/useBoard.ts; rewrote App.tsx, Board.tsx, styles.css, main.tsx, index.html, vite.config.ts.
- Chunk warning FIXED: manualChunks + lazy Board — index 834.73 kB → 20.22 kB; largest chunk vendor-rainbowkit 460.70 kB, no warning. Build exit 0, no errors.
- Viewports (headless Chrome, own profile — never the :9222 rig): 1440px clean, 820px clean, 390px clean via true CDP emulation (plain --window-size=390 headless lays out at a 500px minimum and crops — first 390px shot looked clipped for that reason only; re-checked with emulation, genuinely clean; scrollWidth 390, no overflow).
- Dev state (known VM quirk, not a repo defect): all 61 relayers UNREADABLE in dev — Vite REST proxy still 500; board shows the honest amber warning. Live path verified by direct curl (api-testnet.qore.host 200, test account found:true live:false remaining_blocks 0 — expired as expected). Latest block "…" in dev (EVM RPC unreachable from this VM's browser). Production path (Vercel api/proxy.js) unaffected.
- Contract source (fresh, NO template touched): contracts/Counter.sol + contracts/README.md, ignition/modules/Counter.ts, scripts/deploy-counter.ts / open-window.ts / verify-counter.ts (patterns from docs.qorechain.io). solc 0.8.39 AND 0.8.28, optimizer runs 200 → **371 bytes exact size match**; executable code (first 328 bytes) **byte-identical** to on-chain; full bytecode differs ONLY in the trailing metadata hash (deployed compiled with solc 0.8.28; hash covers original source bytes not in this repo). Strongest match obtainable without the original source; reported honestly in contracts/README.md. No byte match claimed. **Template-approval question now largely moot for the contract** — only the metadata hash differs, unrecoverable without the exact original source bytes.
- Still open: wallet connect / "Send 0 QOR" untested (wallet-test step); no live-data render verified in-browser (needs Vercel deploy); scripts/open-window.ts needs @qorechain/sdk + @cosmjs/stargate (not installed) and verify-/deploy-counter.ts need tsx (not installed) — not typechecked by the build (tsconfig covers src only), not wired into package.json (deploy agent to handle). Dev server died once when /tmp filled (512M tmpfs, Chrome profiles); restarted detached with setsid nohup, GET / 200.
- NEXT: Vercel deploy agent (spawned 06:04 EET) → wallet test → video.

## Deploy agent run (06:13 EET)
- Deploy DONE: production **https://blinkboard-plum.vercel.app** (friend's Vercel account, authenticated as mr-ben-dev; project `blinkboard`; linked via `vercel link`; friend's VERCEL_TOKEN only, transient, never printed). First deploy from aa4d438, redeployed from cf4cea9 so production tracks HEAD (e3b262a). `vercel link` added `.env*` to .gitignore (covers generated .env.local with its OIDC token — gitignored, not committed).
- Bundle MATCH: fresh local `npm run build` vs live HTML — all 5 asset hashes identical: index-KbJBNMIo.js, index-CkRBj69t.css, vendor-motion-BdqyISgK.js, vendor-wagmi-BhnsFxxJ.js, vendor-rainbowkit-B3cUiaxs.js. Re-verified identical after the redeploy.
- Vercel proxy LIVE, real chain state: `/api/rest/qorechain/pqc/v1/evm_window/qor1qcly…` → 200 (found:true, live:false, opened 11173489, expiry 11174089, max_txs 5, used_txs 2 — expired as expected). `/api/rest/cosmos/bank/v1beta1/balances/…` → 200 (uqor 18847019 + 3 ERC-20 balances).
- Scripts FIXED: installed @qorechain/sdk 0.14.0, @cosmjs/stargate 0.39.0, tsx 4.23.15, @types/node as devDependencies; tsconfig.scripts.json + `npm run typecheck:scripts` → exit 0. Real find: open-window.ts was wrong against SDK 0.14.0 (5 type errors: createClient({rest}), deriveUnifiedAccount(client,…), client.transport, result.hash, qorechainRegistry factory) — rewritten to the verified API (createClient({network:"testnet"}), deriveUnifiedAccount(mnemonic), signAndBroadcastHybrid via StargateClient on rpc-testnet.qore.host, result.transactionHash). verify-counter.ts RUN LIVE via tsx: all pass (371 bytes MATCH, all 3 selectors + CountChanged topic, count() = 0, window found=true live=false). open-window.ts / deploy-counter.ts NOT run live (need mnemonic/private key + live window) — stated plainly in script headers.
- Commits pushed as the friend: `cf4cea9` "Deploy to Vercel + fix scripts deps and typecheck", `e3b262a` "Record cf4cea9 redeploy in status log". Remote HEAD e3b262a; working tree clean; no tokens/secrets in any commit.
- NEXT: wallet prep agent (spawned 06:13 EET) → browser-task wallet test → video.

## Fix agent run (06:41–06:47 EET) — 3 wallet-test defects FIXED + verified live

- Commit `a0b7f27` "Fix live window read 404, friendly wallet-rejection message, README auto-open wording" — pushed as Mr-Ben-dev (verified via GitHub API: author + committer login Mr-Ben-dev). Working tree clean except untracked `wallet-test/` (local test evidence, not committed).
- **Defect 1 (production bug) FIXED:** `vercel.json` now rewrites `/lcd-testnet/*` → `https://api-testnet.qore.host/*` and `/lcd-mainnet/*` → `https://api.qore.host/*` (in addition to the existing `/api/rest/*` → `/api/proxy`). No App.tsx change needed. Deployed to production https://blinkboard-plum.vercel.app (friend's Vercel, 50s deploy, aliased). **Bundle MATCH:** live HTML serves index-DID3srfH.js + index-CkRBj69t.css + vendor-motion-BdqyISgK.js / vendor-wagmi-BhnsFxxJ.js / vendor-rainbowkit-B3cUiaxs.js — identical to local dist. **Live verification (curl):** `GET /lcd-testnet/.../evm_window/qor1qcly…` → 200, found:true, live:false, expiry 11304353, used_txs 1. `/lcd-mainnet/.../balances/...` → 200. **Live verification (browser, :9228 QoreX, connected):** "Your account" panel now shows **"EVM window: not usable · 0 blocks · 4 transactions · 3744015 uqor left"** — the real chain state, no longer stuck on "Reading the EVM window…". Balance 18.8146567375 QOR exact. Zero console errors. Driver: `wallet-test/fx-verify-panel.mjs`, shot `fx-1-panel-after-fix.png`.
- **Defect 2 (README) FIXED:** Limits bullet now says the Send button needs a live window but QoreX offers to auto-open a fresh 1-tx window as part of the send (observed 5 Dec 2026); approving sends, rejecting sends nothing. Honest, matches observed behavior.
- **Defect 3 (raw error dump) FIXED:** App.tsx now detects a user rejection (UserRejectedRequestError name via viem `.walk()` + `/user rejected/i` fallback) and shows **"You rejected the request in your wallet. Nothing was sent."** instead of the raw viem dump. **Live verification (browser, :9228):** clicked Send once with the expired window, QoreX showed its auto-open offer, clicked **Reject** — panel shows exactly the friendly sentence, no raw dump, no "Refused:" line, no "Sent:" line. Chain confirms nothing broadcast: window still used_txs 1, remaining 4. No fresh window burned. Drivers: `wallet-test/fx-verify-reject.mjs` + `fx-reject-finish.mjs` (the first attempt's QoreX popup rendered "Loading…" for ~30s after unlock before its buttons appeared — QoreX render delay, not a site defect; the finish script waited and Reject appeared). Shots `fx-2-after-reject.png`, `fx-3-after-reject.png`.
- **Video note (no code fix):** the wallet connection does NOT survive a page reload — QoreX auto-locks after ~1 min, so wagmi cannot reconnect from a locked wallet. The video's connect step MUST be filmed in one continuous session (connect → send without a reload in between). Re-confirmed in this run: the site tab stayed connected across the two verification scripts (~1 min apart) but a reload would drop it.

## Needs the user/friend (flagged to parent, not done by me)
- Faucet claim for qor17hp33hjkye4q45zvqctux9z8hmacvncrlmnt8r (100 QOR, dashboard.qorechain.io/faucet, sign-in required) — friend does it himself or parent arranges a browser task.
- **Template-processing approval: the public template (qorechain/build-before-qday workshop-1) failed an execution-risk check — explicit user approval is needed before any agent copies, runs, builds, or reproduces its files, so the exact 371-byte contract-source reproduction can be established.**
- YouTube channel for the video — friend's own decision (do NOT upload to the user's GG1 channel).
- Project-page edits (video link, Vercel URL) — friend's/user's Chrome, not mine.
- Friend's real name (for commits: using GitHub handle Mr-Ben-dev unless his profile gives a name).

---

## Build agent run — 2026-12-05 ~05:47–06:00 EET

### Git identity (repo-local only)
- `git config user.name` = `Mr-Ben-dev`, `user.email` =
  `228770026+Mr-Ben-dev@users.noreply.github.com` (login + id 228770026 from
  `gh api user` with the friend's GITHUB_TOKEN from `env.mr.txt`; token loaded
  transiently, never printed or stored). Global git config untouched (still
  goat-dev8). Note: `env.mr.txt` has CRLF endings — the raw token carries a
  trailing `\r` that breaks the Authorization header; strip `\r` before use.

### Build — PASS, zero defects
- `npm install`: OK, 572 packages added in 57s (only deprecation warnings for
  @metamask/sdk, @walletconnect/*, uuid — no errors).
- `npm run build` (`tsc --noEmit && vite build`): OK, exit 0, built in 16.36s.
  No TypeScript errors, no build errors. Only note: Rollup chunk-size warning —
  `dist/assets/index-*.js` is 834.73 kB (>500 kB); code-splitting suggested, not
  a defect, left as-is (design agent's call).
- Defects found/fixed: **none**. Nothing in the source needed changing.
- `package-lock.json`: npm pruned 30 `"peer": true` markers (formatting churn
  from the local npm version); no dependency versions changed. Committed.

### Contract-source reconstruction — BLOCKED, not done
- Gap confirmed: repo has no `contracts/`, no Hardhat config, no deploy scripts,
  yet README claims Counter at `0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37`
  (371 bytes runtime code, deployed via Hardhat Ignition from the template).
- On-chain verification (independent of any template, via Diana EVM RPC
  `https://evm-testnet.qore.host`):
  - `eth_getCode` at the claimed address returns exactly **371 bytes** — matches
    the README claim.
  - Bytecode contains exactly the selectors `count()` 0x06661abd,
    `increment()` 0xd09de08a, `set(uint256)` 0x60fe47b1, and the
    `CountChanged(uint256)` event topic — i.e. the deployed contract's interface
    is a Counter with count/increment/set, consistent with the template's
    Counter interface.
- **Why not reconstructed:** the public template repo
  (`github.com/qorechain/build-before-qday`, workshop-1 `01-qday-counter`) was
  cloned to `/tmp/blinkboard-template` for read-only reference, but its content
  failed an execution-risk check: copying, running, building or reproducing its
  files/scripts into this repo is prohibited without the user's explicit
  go-ahead. The template's Counter source was only read as plain text; nothing
  from it was copied into this repo. So `contracts/Counter.sol`,
  `ignition/modules/Counter.ts` and deploy/window/verify scripts were **NOT
  added**. The 371-byte match is therefore verified on-chain for size +
  interface, but a byte-for-byte source reproduction was NOT established.
  Needs: user approval to process the template content, then a coordinator can
  re-run this step (compile the reconstructed source and compare runtime code).

### Dev server — PARTIAL (page OK, Vite REST proxy broken in this VM)
- `npm run dev` (Vite 5.4.21) started detached, port 5173, still running at
  end of this run (log `/tmp/blinkboard-dev.log`).
- `GET /` → **200**, HTML loads, title "Blinkboard — is your relayer up?",
  `/src/main.tsx` → **200**.
- `GET /api/rest/qorechain/pqc/v1/evm_window/qor1qclycplggjl8p72630kkrkxgxmq9t02dxc64fq`
  → **500** (repeatable; `/lcd-testnet/...` proxy also 500). Vite log:
  `http proxy error ... write EPROTO ... SSL routines:tls_validate_record_header:
  wrong version number`. Root cause: this VM sets `NODE_USE_ENV_PROXY=1` and
  routes egress through `hatch-egress-proxy:3128`; Vite's http-proxy TLS
  handshake to `api-testnet.qore.host` fails through that proxy. NOT a repo
  defect and NOT an upstream outage:
  - Direct `curl https://api-testnet.qore.host/qorechain/pqc/v1/evm_window/qor1...`
    (same egress proxy) → **200**, live window JSON:
    `found:true, live:false, opened_height:11173489, expiry_height:11174089,
    max_txs:5, used_txs:2, remaining_blocks:0, remaining_txs:3` — the test
    window has expired, which is real chain state, not a failure.
  - Direct connection without the proxy → TLS failure (exit 35); there is no
    direct egress from this VM.
  - Fixing this would mean teaching Vite's proxy to CONNECT-tunnel through the
    egress proxy — VM-specific config that does not belong in the friend's repo.
    Left for the coordinator to decide; the Board's production path (Vercel
    `api/proxy.js`) is unaffected by the dev-server proxy.
- Board data itself is live REST data (no mock/demo data anywhere in the repo).

### Commits pushed (as Mr-Ben-dev, origin main)
- `a643150` "Add build log and refresh lockfile" (STATUS.md + package-lock.json),
  pushed 2026-12-05 ~06:01 EET, `17b23bf..a643150 main -> main`. Author:
  Mr-Ben-dev <228770026+Mr-Ben-dev@users.noreply.github.com>. Verified on
  GitHub via API (commit author login Mr-Ben-dev).
- `fd9d56e` "Record pushed commit hash in build log" (STATUS.md hash update).

### Still open / needs decisions
1. Contract source + Hardhat scaffolding: blocked on user go-ahead to process
   the template content (see above).
2. Vite dev proxy 500 in this VM (environment quirk, see above) — page and JS
   load fine; live REST data verified via direct curl instead.
3. Test EVM window for the template account is expired (`live:false`,
   `remaining_blocks:0`) — a fresh window is needed before any live wallet test
   (separate step, needs the friend's test wallet, not done here).
4. Chunk-size warning (834 kB index chunk) — optional code-split, design call.

## Design overhaul + contract source (design agent, 5 Dec 2026 ~06:00–06:30 EET)

### Design — new radar identity (no mock data, everything live)
- Identity: "blink" radar scope — phosphor green (#2bff88) + cyan sweep on deep
  space navy, Space Grotesk Variable display + JetBrains Mono Variable for
  addresses/numbers, both self-hosted via @fontsource-variable (Google Fonts
  link removed from index.html). Deliberately NOT the violet/blue gradient of
  the user's four projects.
- Hero: "Is your relayer up?" + live radar SVG — every watched relayer is a
  blip placed by a deterministic hash of its address, coloured by its LIVE
  status (green live / red expired / dim no-window), with a rotating sweep and
  pulsing live rings. Blips are real data, not decoration.
- Pulse/heartbeat: ECG trace that re-draws on every new block, labelled with
  the live latest block number from wagmi.
- Animated counters (framer-motion tweens) for the headline "X of N cannot
  send" + Live/Expired/No-window. While no read has landed yet the headline
  shows "…" — never a "0" that would claim all is fine before data arrives.
- "How a relayer goes dark": 3-step custom-SVG diagram (classical key →
  hybrid-signed window → EVM lane blinks alive/dead), scroll-reveal motion.
- Board: status filter chips with live counts (All / Live / Expired /
  No window / Unreadable), search, add-address (primary action), motion rows,
  pulsing live pills, copy buttons. All numbers still read live from the REST
  API; no mock/demo data anywhere. README Limits section kept intact.
- Motion: framer-motion throughout (entrances, scroll reveals, layout rows);
  lenis smooth scrolling. One primary action per view (See the board /
  Add to board / Send 0 QOR).
- Chunk warning FIXED: manualChunks in vite.config.ts (vendor-react /
  vendor-wagmi / vendor-rainbowkit / vendor-motion) + lazy-loaded Board.
  Index chunk 834.73 kB → 20.22 kB; largest chunk vendor-rainbowkit 460.70 kB,
  no warning.
- Deps added: framer-motion, lenis, @fontsource-variable/space-grotesk,
  @fontsource-variable/jetbrains-mono.

### Visual verification (headless Chrome, own profile — NOT the :9222 rig)
- 1440px: hero, radar + sweep + blips, pulse strip, stats, 3 steps, board
  with chips + table all render cleanly. 820px: radar stacks above headline,
  layout clean. 390px (true device emulation): no page overflow
  (scrollWidth 390), chain badge hidden, text wraps, CTAs fit.
  NOTE: plain `--window-size=390` in headless Chrome lays out at a 500px
  minimum and crops the screenshot — the first 390px shot looked clipped for
  that reason only; re-checked with CDP device emulation, genuinely clean.
- Dev state seen (VM quirk, NOT a repo defect): all 61 relayers UNREADABLE
  in dev — the Vite REST proxy still returns 500 through the egress proxy
  (same as the build agent found). The board shows the honest amber warning
  "61 could not be read from the REST API". Live path verified instead by
  direct curl: api-testnet.qore.host returns 200 with live window JSON
  (test account: found:true, live:false, remaining_blocks 0 — expired, as
  expected). Latest block shows "…" in dev (EVM RPC unreachable from this
  VM's browser); production path (Vercel api/proxy.js) unaffected.
- Not tested in this run: wallet connect / Send 0 QOR click (needs a live
  wallet + window — wallet-test step, separate), real live-data render
  (needs the Vercel deployment — deploy step, separate).

### Contract source — reconstruction COMPLETE, code-identical
- `contracts/Counter.sol` written FRESH from the verified on-chain interface
  (no template file read, copied, run or reproduced — /tmp/blinkboard-template
  untouched). Plus `ignition/modules/Counter.ts` and
  `scripts/deploy-counter.ts` / `open-window.ts` / `verify-counter.ts`
  (original code; window/deploy follow the @qorechain/sdk + @qorechain/evm
  patterns in docs.qorechain.io Quickstart 5 / EVM Guide).
- Compile + compare (solc via npx, first-hand, 5 Dec ~06:20 EET):
  - solc 0.8.39 optimizer runs 200 → runtime **371 bytes** (exact match)
  - solc 0.8.28 optimizer runs 200 → runtime **371 bytes** (exact match)
  - vs `eth_getCode` (https://evm-testnet.qore.host): executable code (first
    328 bytes) **byte-identical**; full bytecode differs ONLY in the trailing
    metadata hash — the deployed contract was compiled with solc 0.8.28
    (trailer `736f6c634300081c0033`) and the hash covers the original source
    bytes, which are not in this repo. Strongest match obtainable without the
    original source. Full detail: contracts/README.md.
- Caveats: `scripts/open-window.ts` needs `@qorechain/sdk` + `@cosmjs/stargate`
  (not installed in the repo — header says so); `scripts/verify-counter.ts`
  and `deploy-counter.ts` need `tsx` to run (not installed). None of the
  scripts are typechecked by `npm run build` (tsconfig covers src only) and
  none are wired into package.json scripts.

### Build
- `npm run build` exit 0 (tsc + vite), no errors, no chunk warning.
- Dev server: died once when /tmp filled (512M tmpfs, Chrome profiles);
  restarted detached with setsid nohup, `GET /` 200 (log /tmp/blinkboard-dev.log).
  /tmp cleaned (profiles removed, PNG evidence kept in /tmp/blink-shots).

### Commits pushed (as Mr-Ben-dev, origin main)
- `d40a737` "Overhaul design: radar identity, live pulse, animated counters"
  (15 files), `defe99e` "Add Counter source reconstructed from the on-chain
  interface" (7 files) — pushed 5 Dec ~06:35 EET, `9db3297..defe99e main -> main`.
  Verified on GitHub via API: both commits author Mr-Ben-dev
  <228770026+Mr-Ben-dev@users.noreply.github.com>, login Mr-Ben-dev. Working
  tree clean. No token/seed in any commit.

## Vercel deploy (06:12 EET, deploy agent)
- Production: https://blinkboard-plum.vercel.app (friend's Vercel account mr-ben-dev, project `blinkboard` already existed, created 2026-12-05T04:05:26Z; linked via `vercel link`, deployed with the friend's VERCEL_TOKEN only — never the user's token/account).
- Deployed commit aa4d438. Live bundle matches a fresh local `npm run build` exactly: index-KbJBNMIo.js, index-CkRBj69t.css, vendor-motion-BdqyISgK.js, vendor-wagmi-BhnsFxxJ.js, vendor-rainbowkit-B3cUiaxs.js (all 5 asset hashes identical, local dist/index.html vs live HTML).
- Redeployed from cf4cea9 after the scripts commit (same bundle hashes — scripts are not in the app bundle; live HTML re-verified identical, proxy still 200). Production now tracks HEAD.
- Vercel proxy verified live: GET /api/rest/qorechain/pqc/v1/evm_window/qor1qclycplggjl8p72630kkrkxgxmq9t02dxc64fq → HTTP 200, {"found":true,"live":false,"remaining_blocks":"0","remaining_txs":"3",...} (expired, real chain state). GET /api/rest/cosmos/bank/v1beta1/balances/<same> → HTTP 200, uqor 18847019 + 3 ERC-20 balances.
- Scripts fixed (this deploy): installed @qorechain/sdk 0.14.0 + @cosmjs/stargate 0.39.0 + tsx 4.23.15 + @types/node as devDependencies; added tsconfig.scripts.json + `npm run typecheck:scripts`. open-window.ts was WRONG against SDK 0.14.0 (createClient({rest}), deriveUnifiedAccount(client,…), client.transport, result.hash) — rewrote it to the real API: createClient({network:"testnet"}), deriveUnifiedAccount(mnemonic), directSignerFromPrivateKey, signAndBroadcastHybrid via StargateClient on rpc-testnet.qore.host, result.transactionHash. `npm run typecheck:scripts` exit 0. verify-counter.ts RUN LIVE via tsx: 371 bytes MATCH, all selectors + event topic present, count()=0, test window found=true live=false. open-window.ts NOT run live (needs the deployer's MNEMONIC, not in this repo) and deploy-counter.ts NOT run live (needs PRIVATE_KEY + a live window; Counter already deployed, script refuses to redeploy) — both typecheck only, stated in their headers.
- Commits pushed as Mr-Ben-dev (friend token, transient shell var only): `6c478cd` "Deploy to Vercel + fix scripts deps and typecheck" (7 files).
- NEXT: wallet test → video.

## Wallet prep (06:20 EET, wallet-prep agent)

- Rig first: :9222 / :9226 / :9227 all CDP-OK (Chrome 158; :9222 .107, wallets .88);
  `free` available ~1.3 GB; healthcheck.log last OK 2026-12-05 03:42:15 UTC (full
  stack restart). Nothing restarted, nothing touched.
- Faucet: **new video address STILL UNFUNDED** — `qor17hp33hjkye4q45zvqctux9z8hmacvncrlmnt8r`
  balances `[]`, no account on chain, no window. The faucet claim has NOT landed.
  The VIDEO cannot be filmed on that address until the claim lands. (REST host
  correction: the SDK endpoints are `api-testnet.qore.host` / `rpc-testnet.qore.host`,
  NOT `rest-diana.qorechain.io` — direct curl to the latter times out.)
- Fallback (friend's wallet): seed from `env.mr.txt` derived transiently via
  `deriveUnifiedAccount` — **MATCHES** the expected account exactly:
  `qor1qclycplggjl8p72630kkrkxgxmq9t02dxc64fq` /
  `0x063E4C07e844BE70F95a8bED61d8C836C055Bd4d`. Balance **18,847,019 uqor
  (18.847019 QOR)** + 3 ERC-20 balances. Old window expired (opened 11173489,
  expiry 11174089, used 2/5).
- **Window OPENED LIVE for the friend's account** — tx
  `3838340682148D987D54F76203FBC0CEBFDC71D470B7C175CB9802ED067C30E5`, height
  **11303753**, expiry **11304353** (600 blocks, 5 txs, max 3,750,000 uqor,
  any-contract scope). Verified on chain: found:true, live:true, used 0/5,
  remaining_blocks 567 at 04:20 UTC (~45–65 min left — browser task must run NOW).
- **Script bug found + fixed live:** `scripts/open-window.ts` (as rewritten by the
  deploy agent) used `signAndBroadcastHybrid` + `directSignerFromPrivateKey`,
  which encodes the pubkey as `/cosmos.crypto.secp256k1.PubKey`; the friend's
  on-chain account stores `/cosmos.evm.crypto.v1.ethsecp256k1.PubKey`, so the
  chain rejected the broadcast (code 8, "pubKey does not match signer address").
  Rewrote it to `EthNativeSigner` (ethsecp256k1 pubkey type URL, hybrid mode) —
  broadcast succeeded first try. Also fixed the post-broadcast verify print,
  which crashed on BigInt serialisation (`JSON.stringify` of BigInts) and made
  the script exit 1 AFTER a successful broadcast. `npm run typecheck:scripts`
  exit 0. Committed as Mr-Ben-dev (see below).
- Friend browsers launched (fresh profiles, `setsid nohup`, mirrored
  `relaunch-real-browsers.sh` flags, SPKI `snkxYg1o…` recomputed from the CA):
  **:9228 QoreX** pid **24672** (`cft-profile-friend`), **:9229 MetaMask** pid
  **24674** (`cft-profile-friend-mm`) — both CDP-OK Chrome 158.0.8127.88.
  User's :9226/:9227 untouched. RAM was 1,294 MB available at launch, so both
  were launched (threshold was ~1 GB for one-only).
- Browser-task brief: `WALLET_TEST_BRIEF.md` — friend's seed (provided by parent
  at run time, NOT in the file), Diana 9800 check, live-site checks (61 relayers,
  latest block, count()=0), "Send 0 QOR to yourself" with the live window,
  refusal-path attempt with the unfunded video address if possible, full defect
  sweep. Seed handling rules restated in the brief.
- NEXT: parent runs the browser task on :9228/:9229 NOW (window expires
  ~05:25 UTC / 07:25 EET, estimate) → video (still blocked on the faucet claim
  for the video address — film the test on the friend's wallet only if the
  user/friend explicitly re-decides; the VIDEO itself must use the new address).
