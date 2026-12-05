# Blinkboard

A live health board for QoreChain dApp relayers. For a list of accounts it reads
each account's EVM authorisation window from the Diana testnet REST API and shows
whether it is live or expired, how many blocks, transactions and value are left,
and the account's QOR balance. The headline reads "X of N relayers cannot send
transactions right now".

## Why it matters

QoreChain admits an EVM transaction only while the sender has a live EVM
authorisation window. When a window expires, a relayer silently stops being able
to send, and nothing in the wallet warns it. Blinkboard makes that state visible
before users notice failed transactions.

## Run

```sh
npm install
npm run dev        # http://localhost:5173 (Vite proxies /api/rest to api-testnet)
npm run build
```

Production: `vercel.json` rewrites `/api/rest/*` to `api/proxy.js`, a GET-only
serverless proxy that forwards only two allowlisted read paths
(`evm_window/qor1...` and `bank/v1beta1/balances/qor1...`).

## Quantum Pass requirements

| Requirement | Status |
| --- | --- |
| Scaffolded with `create-qorechain-dapp@0.14.0` (`viem-wagmi` template) | Done |
| QoreX connect (template's `qorexWallet`, kept) | Done (connect and read; the QoreX wallet does not sign EVM yet) |
| Contract deployed to Diana testnet (chain 9800) | Done (Counter, template contract; see records below) |
| Hybrid-signed transaction through the app/template flow | Done for the EVM send and the native window open (see records); both were sent with the template's scripts, not the browser QoreX wallet |

## Testnet records (Diana, chain 9800)

Test account: `0x063E4C07e844BE70F95a8bED61d8C836C055Bd4d` (`qor1qclycplggjl8p72630kkrkxgxmq9t02dxc64fq`), the template's test wallet. Its ML-DSA-87 key was already registered.

| Step | Result | Reference |
| --- | --- | --- |
| EVM window open (native lane, via the template's `window open` helper; 600 blocks, 5 txs) | REST `code 0`, height 11173489 | tx `AB1BE6642ACF7C726234EF3FE58910D2D0509A9573A8D9F7F5463AEC04161294`, [explorer](https://explore.qore.network/tx/AB1BE6642ACF7C726234EF3FE58910D2D0509A9573A8D9F7F5463AEC04161294) |
| Counter contract deploy (Hardhat Ignition, template contract) | receipt `status 0x1`, block 11173575 | tx `0x2667cb2ed43c5b4e6a9ed3cdfc61def09e79221f8a3e7108d1ea49a41c33f814`, [explorer](https://explore.qore.network/tx/0x2667cb2ed43c5b4e6a9ed3cdfc61def09e79221f8a3e7108d1ea49a41c33f814) |
| Contract address | `0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37` (371 bytes of runtime code) | address on the EVM RPC `eth_getCode` |
| Zero-value self send through the window | receipt `success`, block 11173598 | tx `0x2200ae745c6e0e0297a322282bf94177ae91f95daa31b0441f4a75412b3ed568`, [explorer](https://explore.qore.network/tx/0x2200ae745c6e0e0297a322282bf94177ae91f95daa31b0441f4a75412b3ed568) |

Verify the native window-open tx:
`curl https://api-testnet.qore.host/cosmos/tx/v1beta1/txs/AB1BE6642ACF7C726234EF3FE58910D2D0509A9573A8D9F7F5463AEC04161294` returns `tx_response.code = 0`.

## Contract source

`contracts/Counter.sol` is written fresh from the deployed contract's verified
on-chain interface (selectors `count()` 0x06661abd, `increment()` 0xd09de08a,
`set(uint256)` 0x60fe47b1, `CountChanged(uint256)` event). Compiled with solc
0.8.28, optimizer runs 200, its runtime is **371 bytes — the exact deployed
size — and its executable code is byte-identical** to `eth_getCode` on Diana;
only the trailing metadata hash differs (it hashes the source file, whose
original bytes are not in this repo). Full comparison: `contracts/README.md`.
`ignition/modules/Counter.ts` is the deploy module; `scripts/` holds
`deploy-counter.ts`, `open-window.ts` and `verify-counter.ts`.

## Limits (honest)

- Testnet only (Diana, chain 9800, `api-testnet.qore.host`). Nothing here runs on mainnet.
- The EVM send and the deploy were made with the Hardhat template scripts using the test wallet from the seed, not the QoreX browser wallet (which cannot sign EVM transactions yet). The Board itself sends nothing.
- Whether the window open counts as the hybrid-signed transaction is the judges' call. It is a native-lane message signed with the account's ML-DSA-87 key.
- The Board reads public REST data. An account with no window is shown as "no window". An account that cannot be read is shown as unreadable and is not counted in the headline.
- The template's "Send 0 QOR" button is kept as the template demo. It needs a live window to send — but with an expired window QoreX does not simply refuse: observed 5 Dec 2026, it offers to open a fresh 1-transaction window as part of the send (signed with the account's hybrid ML-DSA-87 key, replacing any window you have open). Approving that offer sends the transaction; rejecting it sends nothing.
