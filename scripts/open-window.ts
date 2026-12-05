/**
 * Open an EVM authorisation window for the deployer on Diana testnet.
 *
 * Run:  npx tsx scripts/open-window.ts [blocks] [max-txs] [max-value-uqor]
 * Env:   MNEMONIC — the account's mnemonic (the same one the ML-DSA-87 key
 *        was derived from). Never commit it; never print it.
 *
 * The window is a native-lane MsgOpenEVMWindow, signed hybrid (secp256k1 +
 * ML-DSA-87) through @qorechain/sdk — the classical key alone can never open
 * one. Opening replaces any open window. Defaults: 600 blocks, 5 txs,
 * 3,750,000 uqor (the same bounds as the window opened for the original
 * Counter deploy, tx AB1BE6642ACF7C726234EF3FE58910D2D0509A9573A8D9F7F5463AEC04161294).
 *
 * NOTE: @qorechain/sdk and @cosmjs/stargate are NOT installed in this repo.
 * Install them to run this script: `npm i @qorechain/sdk @cosmjs/stargate tsx`.
 * The call shape follows docs.qorechain.io Quickstart 5 — check it against
 * the installed SDK version before running against a funded account.
 */
import { createClient, deriveUnifiedAccount, EthNativeSigner, openEvmWindowMsg, fetchEvmWindow } from "@qorechain/sdk";

const REST = "https://api-testnet.qore.host";

async function main() {
  const mnemonic = process.env.MNEMONIC;
  if (!mnemonic) throw new Error("Set MNEMONIC in the environment.");
  const blocks = Number(process.argv[2] ?? 600);
  const maxTxs = Number(process.argv[3] ?? 5);
  const maxValue = process.argv[4] ?? "3750000";

  const client = createClient({ rest: REST });
  const account = await deriveUnifiedAccount(client, { mnemonic });
  const signer = new EthNativeSigner(account);

  const open = openEvmWindowMsg({
    sender: account.cosmos,
    blocks,
    maxTxs,
    maxValue,
  });
  const result = await signer.signAndBroadcast(client.transport, { messages: [open] });
  console.log("Window-open tx:", result.hash);

  const w = await fetchEvmWindow({ rest: REST, address: account.cosmos });
  console.log("Window now:", JSON.stringify({ found: w.found, live: w.live, remainingBlocks: w.remainingBlocks, remainingTxs: w.remainingTxs }));
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
