# Wallet Test Brief — Blinkboard (friend's project, NOT the user's)

**Prepared:** 5 Dec 2026 ~06:20 EET (04:20 UTC) by the wallet-prep agent.
**For:** the parent agent's browser task. This brief is process only — no seed,
no token, no private key is written anywhere in this file.

## ⏰ URGENCY — read first

The live EVM window below expires at block **11304353** — about **567 blocks
remaining as of 04:20 UTC**, roughly **45–65 minutes** (Diana runs ~4–7 s/block;
treat as an estimate). **Start the browser task immediately.** If the window
expires before the "Send 0 QOR" click, the wallet-prep agent must open a fresh
one (script `scripts/open-window.ts` now works — see STATUS.md) and this brief
must be re-issued with the new tx hash. Do NOT start the browser task if the
window is already expired — check it first via the Vercel proxy or REST
(see "Verify the window" below).

## Which wallet / which seed

**Use the FRIEND'S wallet** — NOT the new video address.

- Why: the new video address (`0xF5c318dE56266A0aD04c0617c31447beFB864F03` /
  `qor17hp33hjkye4q45zvqctux9z8hmacvncrlmnt8r`) is **still unfunded** — the
  faucet claim has NOT landed (balance 0, no account on chain, no window).
  The VIDEO must use that address once funded (user's explicit instruction),
  but today's live test cannot run on it.
- The friend's wallet is funded and has the live window below.
- **Seed: SEED PROVIDED BY PARENT AT RUN TIME** (from the friend's env file,
  key `seed`). The parent hands it to the browser task directly. Never write
  it into any file, log, screenshot, or chat transcript.

## Expected values (verified on chain 04:20 UTC)

- Friend's account: EVM `0x063E4C07e844BE70F95a8bED61d8C836C055Bd4d`,
  Cosmos `qor1qclycplggjl8p72630kkrkxgxmq9t02dxc64fq`
- Balance: **18,847,019 uqor = 18.847019 QOR** (+ 3 ERC-20 balances)
- ML-DSA-87 key: registered (found:true)
- **Live window tx: `3838340682148D987D54F76203FBC0CEBFDC71D470B7C175CB9802ED067C30E5`**,
  height **11303753**, expiry **11304353**, 600 blocks, **5 txs, 0 used**,
  max value **3,750,000 uqor (3.75 QOR)**, scope: any contract
  (`allowed_targets: []`, `native_only: false`)
- Counter contract: `0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37`,
  `count()` = 0, runtime 371 bytes
- Live site: https://blinkboard-plum.vercel.app
- New video address (UNFUNDED — do NOT test with it today):
  `0xF5c318dE56266A0aD04c0617c31447beFB864F03` /
  `qor17hp33hjkye4q45zvqctux9z8hmacvncrlmnt8r`, balance 0, no window

## Browsers — already launched, DO NOT touch the user's

- **:9228 QoreX** — profile `~/workspace/chrome-machine/cft-profile-friend`,
  pid 24672, CDP OK (Chrome 158.0.8127.88). Fresh profile, wallet NOT imported yet.
- **:9229 MetaMask** — profile `~/workspace/chrome-machine/cft-profile-friend-mm`,
  pid 24674, CDP OK. Fresh profile, wallet NOT imported yet.
- **NEVER touch :9222, :9226 (`cft-profile-real` QoreX) or :9227
  (`cft-profile-real-mm` MetaMask)** — those are the USER's browsers/wallets.
  Never run `start.sh` / `rebuild.sh`. If :9228/:9229 die, report it — do not
  relaunch the user's browsers.

## Verify the window (before touching the UI)

- `curl https://api-testnet.qore.host/qorechain/pqc/v1/evm_window/qor1qclycplggjl8p72630kkrkxgxmq9t02dxc64fq`
  — must show `"found":true,"live":true,"remaining_txs":"5"` (or fewer if a
  tx was already spent). If `live:false`, STOP and tell the parent.
- Or via the site's own proxy:
  `https://blinkboard-plum.vercel.app/api/rest/qorechain/pqc/v1/evm_window/qor1qclycplggjl8p72630kkrkxgxmq9t02dxc64fq`

## Steps for the browser task

1. **Import the friend's seed into QoreX (:9228).** Open the QoreX extension,
   restore/import wallet with the seed provided by the parent at run time.
   Confirm the imported address is exactly
   `0x063E4C07e844BE70F95a8bED61d8C836C055Bd4d`. Screenshot the import + the
   wallet home screen.
2. **Import the same seed into MetaMask (:9229).** Same seed, same address.
   Screenshot the import + the account screen. (MetaMask is the second
   wallet for cross-check; the Blinkboard flow itself uses QoreX.)
3. **Switch QoreX to Diana testnet (chain 9800) if it reverted to mainnet
   (9801).** QoreX reverts to mainnet after restarts — check the network
   indicator first. The site and the window are Diana-only.
4. **Open https://blinkboard-plum.vercel.app in :9228.** Screenshot the full
   landing. Confirm the board renders LIVE data (not placeholders):
   **61 relayers**, live/expired counts, latest block height, and the
   Counter state (`count()` = 0). Note the exact numbers shown and the block
   height shown vs the chain head at that moment.
5. **Connect QoreX to the site.** Use the site's connect flow (RainbowKit /
   QoreX). Confirm the connected address shown is
   `0x063E…Bd4d`. Screenshot every connect prompt and approval screen.
6. **Click "Send 0 QOR to yourself" with the live window.** This is the
   real-wallet test. Approve in QoreX. Record the **transaction hash**,
   the block, and the confirmation shown on the site. Screenshot before,
   during (QoreX approval), and after. After the send, re-check the window
   on chain: `used_txs` must have gone 0 → 1 and `remaining_txs` 5 → 4.
7. **Refusal path (only if a second account without a window is available).**
   The new video address has no window and no funds — importing it as a
   second account in QoreX and attempting the same send SHOULD be refused
   (no live window). Attempt it only if QoreX lets the unfunded account be
   added without friction; do NOT fund it, do NOT force it, and if the
   attempt is impossible (e.g. QoreX demands funds first) record that
   plainly as "refusal path not testable from this account" rather than
   faking it. Screenshot whatever the refusal (or blocker) looks like.
8. **Defect sweep.** While on the site: every section, link, button, and
   flow; copy, numbers, layout at 1440px; any console error, hang, or stale
   number (compare every number on screen against the chain values above).
   Screenshot every screen and log every defect verbatim — including
   cosmetic ones.

## Rules for the browser task

- Friend's project, friend's wallets, friend's funds ONLY. Never the user's
  wallets, deployer, or funds; never `:9226`/`:9227`.
- Never print, store, or screenshot the seed phrase itself (the QoreX /
  MetaMask import screens show it — capture the screens AFTER import, or
  crop/redact the phrase). No seed in any file, log, or report.
- The window covers at most 5 txs / 3.75 QOR total — do NOT burn txs on
  repeat clicks. One "Send 0 QOR" is the test; further clicks only if the
  first demonstrably failed and the window still has txs left.
- If anything differs from the expected values above (different address,
  wrong network, stale numbers, failed send), STOP that step, screenshot,
  and report the exact discrepancy — do not improvise a workaround.
- Report back: tx hash of the "Send 0 QOR" (or the exact failure), window
  `used_txs` before/after, screenshots, and the full defect list.
