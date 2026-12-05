/**
 * Deploy the Blinkboard Counter to Diana testnet (chain 9800).
 *
 * Run:  npx tsx scripts/deploy-counter.ts
 * Env:   PRIVATE_KEY — the deployer's secp256k1 key (0x-prefixed hex).
 *        The account must already have a registered ML-DSA-87 key AND a live
 *        EVM window (see scripts/open-window.ts) — without a window the EVM
 *        lane refuses the deploy transaction. The script checks the window
 *        first and stops if it is not live.
 *
 * The script compiles contracts/Counter.sol itself with solc 0.8.28,
 * optimizer runs 200 — the settings that reproduce the deployed 371-byte
 * runtime — then deploys with viem + @qorechain/evm.
 */
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createPublicClient, createWalletClient, http } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { evmWindowStatus, qorechainTestnet, toQorAddress } from "@qorechain/evm";

const COUNTER_ADDRESS = "0xE5C016dA53176ff2974F217FbAEd34cC8EC60f37";
const EXPECTED_RUNTIME_BYTES = 371;

const COUNTER_ABI = [
  { type: "function", name: "count", inputs: [], outputs: [{ type: "uint256" }], stateMutability: "view" },
  { type: "function", name: "increment", inputs: [], outputs: [], stateMutability: "nonpayable" },
  { type: "function", name: "set", inputs: [{ type: "uint256" }], outputs: [], stateMutability: "nonpayable" },
  { type: "event", name: "CountChanged", inputs: [{ type: "uint256", indexed: false }] },
] as const;

function compileCounter(): { abi: typeof COUNTER_ABI; creationBytecode: `0x${string}` } {
  const src = readFileSync(new URL("../contracts/Counter.sol", import.meta.url), "utf8");
  const input = {
    language: "Solidity",
    sources: { "Counter.sol": { content: src } },
    settings: {
      optimizer: { enabled: true, runs: 200 },
      outputSelection: { "*": { "*": ["abi", "evm.bytecode.object", "evm.deployedBytecode.object"] } },
    },
  };
  const raw = execFileSync("npx", ["-y", "solc@0.8.28", "--standard-json"], {
    input: JSON.stringify(input),
    encoding: "utf8",
    maxBuffer: 10 * 1024 * 1024,
  });
  const out = JSON.parse(raw.slice(raw.indexOf("{")));
  const errors = (out.errors ?? []).filter((e: any) => e.severity === "error");
  if (errors.length > 0) throw new Error(errors.map((e: any) => e.formattedMessage).join("\n"));
  const c = out.contracts["Counter.sol"]["Counter"];
  const runtimeBytes = c.evm.deployedBytecode.object.length / 2;
  if (runtimeBytes !== EXPECTED_RUNTIME_BYTES) {
    throw new Error(`Compiled runtime is ${runtimeBytes} bytes, expected ${EXPECTED_RUNTIME_BYTES}`);
  }
  return { abi: COUNTER_ABI, creationBytecode: `0x${c.evm.bytecode.object}` };
}

async function main() {
  const pk = process.env.PRIVATE_KEY as `0x${string}` | undefined;
  if (!pk) throw new Error("Set PRIVATE_KEY (0x-prefixed hex) in the environment.");
  const account = privateKeyToAccount(pk);
  const publicClient = createPublicClient({ chain: qorechainTestnet, transport: http() });

  // The already-deployed Counter is the reference: refuse to redeploy over it.
  const existing = await publicClient.getCode({ address: COUNTER_ADDRESS });
  if (existing && existing !== "0x") {
    console.log(`Counter already deployed at ${COUNTER_ADDRESS} (${(existing.length - 2) / 2} bytes). Nothing to do.`);
    return;
  }

  // An EVM send is refused without a live window — check before spending gas.
  const window = await evmWindowStatus({
    rest: "https://api-testnet.qore.host",
    address: toQorAddress(account.address),
  });
  if (!window.found || !window.live) {
    throw new Error(
      `No live EVM window for ${account.address} (found=${window.found}, live=${window.live}). Open one first: npx tsx scripts/open-window.ts`,
    );
  }
  console.log(
    `Window live: ${window.remainingBlocks} blocks, ${window.remainingTxs} txs, ${window.remainingValue} uqor left.`,
  );

  const { abi, creationBytecode } = compileCounter();
  const wallet = createWalletClient({ account, chain: qorechainTestnet, transport: http() });
  const hash = await wallet.deployContract({ abi, bytecode: creationBytecode });
  console.log("Deploy tx:", hash);
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  console.log("Deployed at:", receipt.contractAddress, "status:", receipt.status);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
