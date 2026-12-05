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

## Needs the user/friend (flagged to parent, not done by me)
- Faucet claim for qor17hp33hjkye4q45zvqctux9z8hmacvncrlmnt8r (100 QOR, dashboard.qorechain.io/faucet, sign-in required) — friend does it himself or parent arranges a browser task.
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
