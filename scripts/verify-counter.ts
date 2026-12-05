/**
 * Verify the deployed Counter on Diana testnet, first-hand.
 *
 * Run:  npx tsx scripts/verify-counter.ts
 * Checks, against eth_getCode + the REST window endpoint:
 *   - the contract exists at 0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37
 *   - runtime code is 371 bytes
 *   - the bytecode contains the count()/increment()/set(uint256) selectors
 *     and the CountChanged(uint256) event topic
 *   - count() reads back a value
 *   - the template test account's window state (historical reference)
 *
 * Uses only deps already installed in this repo (viem + @qorechain/evm).
 * tsx is installed as a devDependency; typechecked via
 * `npm run typecheck:scripts`. This script is a verification helper, not
 * part of the app bundle.
 */
import { createPublicClient, http, keccak256, toHex } from "viem";
import { evmWindowStatus, qorechainTestnet, toQorAddress } from "@qorechain/evm";

const COUNTER = "0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37" as const;
const TEST_ACCOUNT = "0x063E4C07e844BE70F95a8bED61d8C836C055Bd4d" as const;

const SELECTORS = {
  "count()": "06661abd",
  "increment()": "d09de08a",
  "set(uint256)": "60fe47b1",
};
const EVENT_TOPIC = keccak256(toHex("CountChanged(uint256)")).slice(2);

async function main() {
  const client = createPublicClient({ chain: qorechainTestnet, transport: http() });
  const code = await client.getCode({ address: COUNTER });
  if (!code || code === "0x") throw new Error(`No code at ${COUNTER}`);
  const bytes = (code.length - 2) / 2;
  console.log(`Runtime code: ${bytes} bytes (expected 371) — ${bytes === 371 ? "MATCH" : "MISMATCH"}`);
  const hex = code.slice(2).toLowerCase();
  for (const [name, sel] of Object.entries(SELECTORS)) {
    console.log(`  selector ${name} 0x${sel}: ${hex.includes(sel) ? "present" : "MISSING"}`);
  }
  console.log(`  event CountChanged(uint256) topic: ${hex.includes(EVENT_TOPIC) ? "present" : "MISSING"}`);
  const count = await client.readContract({
    address: COUNTER,
    abi: [{ type: "function", name: "count", inputs: [], outputs: [{ type: "uint256" }], stateMutability: "view" }],
    functionName: "count",
  });
  console.log(`  count() = ${count}`);

  const w = await evmWindowStatus({ rest: "https://api-testnet.qore.host", address: toQorAddress(TEST_ACCOUNT) });
  console.log(`Test account window: found=${w.found} live=${w.live} remainingBlocks=${w.remainingBlocks} remainingTxs=${w.remainingTxs}`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
