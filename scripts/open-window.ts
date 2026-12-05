/**
 * Open an EVM authorisation window for the deployer on Diana testnet.
 *
 * Run:  npx tsx scripts/open-window.ts [blocks] [max-txs] [max-value-uqor]
 * Env:   MNEMONIC — the account's mnemonic (the same one the ML-DSA-87 key
 *        was derived from). Never commit it; never print it.
 *
 * The window is a native-lane MsgOpenEVMWindow, signed hybrid (secp256k1 +
 * ML-DSA-87) through @qorechain/sdk 0.14.0 (`signAndBroadcastHybrid`, broadcast
 * via a @cosmjs/stargate StargateClient on the testnet RPC endpoint).
 * Opening replaces any open window. Defaults: 600 blocks, 5 txs,
 * 3,750,000 uqor (the same bounds as the window opened for the original
 * Counter deploy, tx AB1BE6642ACF7C726234EF3FE58910D2D0509A9573A8D9F7F5463AEC04161294).
 *
 * NOT RUN LIVE by the deploy agent: it needs the deployer's MNEMONIC, which
 * is not in this repo. Typechecked only (`npm run typecheck:scripts`).
 * The account must already have a registered ML-DSA-87 key; the script does
 * not register one.
 */
import { StargateClient } from "@cosmjs/stargate";
import { hexToBytes } from "viem";
import {
  createClient,
  deriveUnifiedAccount,
  directSignerFromPrivateKey,
  fetchEvmWindow,
  openEvmWindowMsg,
  qorechainRegistry,
  signAndBroadcastHybrid,
} from "@qorechain/sdk";

async function fetchSequence(rest: string, address: string): Promise<{ accountNumber: bigint; sequence: bigint }> {
  const res = await fetch(`${rest}/cosmos/auth/v1beta1/accounts/${address}`, {
    headers: { accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Account query failed: HTTP ${res.status}`);
  const json = (await res.json()) as { account?: { value?: unknown } & Record<string, unknown> };
  const raw = (json.account?.value ?? json.account) as Record<string, unknown> | undefined;
  const accountNumber = raw?.account_number;
  const sequence = raw?.sequence;
  if (typeof accountNumber !== "string" || typeof sequence !== "string") {
    throw new Error(`Account ${address} has no account_number/sequence on chain (not yet created?).`);
  }
  return { accountNumber: BigInt(accountNumber), sequence: BigInt(sequence) };
}

async function main() {
  const mnemonic = process.env.MNEMONIC;
  if (!mnemonic) throw new Error("Set MNEMONIC in the environment.");
  const blocks = Number(process.argv[2] ?? 600);
  const maxTxs = Number(process.argv[3] ?? 5);
  const maxValue = process.argv[4] ?? "3750000";

  const client = createClient({ network: "testnet" });
  const rest = client.network.endpoints.rest;
  const account = await deriveUnifiedAccount(mnemonic);
  const signer = await directSignerFromPrivateKey(hexToBytes(account.privateKey as `0x${string}`), "qor");

  const { accountNumber, sequence } = await fetchSequence(rest, account.cosmos);
  const fee = await client.fees.estimate();

  const open = openEvmWindowMsg({
    sender: account.cosmos,
    blocks,
    maxTxs,
    maxValue,
  });

  const transport = await StargateClient.connect(client.network.endpoints.rpc);
  try {
    const result = await signAndBroadcastHybrid({
      registry: qorechainRegistry(),
      signer,
      pqcKeypair: account.pqc,
      messages: [open],
      fee,
      chainId: client.network.chainId,
      accountNumber,
      sequence,
      rest,
      transport,
    });
    console.log("Window-open tx:", result.transactionHash, "height:", result.height);
  } finally {
    transport.disconnect();
  }

  const w = await fetchEvmWindow({ rest, address: account.cosmos });
  console.log("Window now:", JSON.stringify({ found: w.found, live: w.live, remainingBlocks: w.remainingBlocks, remainingTxs: w.remainingTxs }));
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
