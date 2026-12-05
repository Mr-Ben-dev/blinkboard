# Counter contract — source reconstruction

`Counter.sol` was written fresh from the deployed contract's verified on-chain
interface — selectors `count()` 0x06661abd, `increment()` 0xd09de08a,
`set(uint256)` 0x60fe47b1, `CountChanged(uint256)` event — and its 371-byte
runtime code at `0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37` (Diana testnet).
No template file was read, copied or reproduced to write it.

## Compile + compare (run 5 Dec 2026, first-hand)

```sh
# solc 0.8.28, optimizer enabled, runs 200 — the settings that reproduce the deploy
npx -y solc@0.8.28 --standard-json < input.json   # see scripts/verify-counter.ts
```

| Check | Result |
| --- | --- |
| Runtime size, fresh source, solc 0.8.39, optimizer runs 200 | **371 bytes** — exact match |
| Runtime size, fresh source, solc 0.8.28, optimizer runs 200 | **371 bytes** — exact match |
| Executable code (first 328 bytes) vs `eth_getCode` on Diana | **byte-identical** |
| Full runtime bytecode vs `eth_getCode` | differs only in the trailing metadata hash |

The deployed contract was compiled with **solc 0.8.28** (its metadata trailer
reads `736f6c634300081c0033`). The only remaining difference is the 32-byte
IPFS metadata hash (bytes 328–360), which hashes the source file's content:
the original source bytes are not in this repo, so no fresh source can
reproduce that hash. The executable code is identical and the size is exact —
that is the strongest match obtainable without the original source.

## Deploy

Requires a live EVM window first (an EVM send is refused without one).
See `scripts/open-window.ts` (native lane, hybrid ML-DSA-87 signature) and
`scripts/deploy-counter.ts` (viem + `@qorechain/evm`). Hardhat is not
installed in this repo; `ignition/modules/Counter.ts` is the module for the
deploy step if Hardhat is added.
