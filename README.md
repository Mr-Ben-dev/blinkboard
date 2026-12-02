# Blinkboard

A live health board for QoreChain dApp relayers. For a list of accounts it reads
each account's EVM authorisation window from the Diana testnet REST API and shows
whether it is live or expired, how many blocks, transactions and value are left,
and the account's QOR balance. The headline reads "X of N relayers cannot send
transactions right now".

## Why it matters

QoreChain admits an EVM transaction only while the sender has a live EVM
authorisation window. When a window expires, a relayer silently stops being able
to send: nothing in the wallet warns it. Blinkboard makes that state visible
before users notice failed transactions.

## Run

```sh
npm install
npm run dev        # http://localhost:5173 (Vite proxies /api/rest to api-testnet)
npm run build
```

Production: `vercel.json` rewrites `/api/rest/*` to `api/proxy.js`, a GET-only
serverless proxy that only forwards two allowlisted read paths
(`evm_window/qor1...` and `bank/v1beta1/balances/qor1...`).

## Quantum Pass requirements

| Requirement | Status |
| --- | --- |
| Scaffolded with `create-qorechain-dapp@0.14.0` (`viem-wagmi` template) | Done |
| QoreX connect (template's `qorexWallet`, kept) | Done (connect and read; the QoreX wallet does not sign EVM yet) |
| Contract deployed to Diana testnet (chain 9800) | Not done (see limits) |
| Hybrid-signed transaction through the app/template flow | Not done (see limits) |

## Limits (honest)

- Testnet only (Diana, chain 9800, `api-testnet.qore.host`). Nothing here runs on mainnet.
- No contract has been deployed and no hybrid-signed transaction has been sent yet.
  The template's send path needs an ML-DSA-87 key and an open EVM window, which were
  not set up for this entry.
- The Board reads public REST data; an account with no window is reported as "no window",
  and an account that cannot be read is reported as unreadable and not counted.
- The template's own "Send 0 QOR" button is kept as the QoreX/EVM template demo; it will be
  refused unless the connected account has a live window.
