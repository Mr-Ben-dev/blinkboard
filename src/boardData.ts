// Shared board data: the watched relayer list, the live REST reads, and the
// status model. Every number on screen comes from these reads — no mock data.
import { parseEvmWindow, toQorAddress } from "@qorechain/evm";

// Public relayer addresses to watch. A connected QoreX/injected account is added too.
// 61 accounts that opened EVM windows on Diana (scanned from chain, 2026-12-02T23:31:32.119Z); live status is read at runtime.
export const RELAYERS: string[] = ["0xF6e6fb2d33Bef3043682658E2b69F3a2F8616cCD","0x24bf5471b96f233f5d9a4eccbdf2c5abd0a9b7d0","0xc775c87eac7b2086b476887242e605e1d8609eea","0x063e4c07e844be70f95a8bed61d8c836c055bd4d","0x452e6d3a530efce26748a366168f1d0e24d22f8f","0xb657d301b73631b5954831da4400217ece7c427d","0x7a69502382a0288041e1c1584faefb4ce2a1cc3d","0x54c7c6201cd120f52ee1a0076b7170682b1f0e38","0x73eb23e8f18143691f60f0ff2f3edf85ca5463a2","0xf73b99307691b75776334a8c339198e3b1c115d0","0x04319887955fd849666e1a3b1b10be749cf422ff","0xb471c97f52a250b84cf7ca4662717679f3a31680","0x96ce0b92f586ad966c54e20a31bbc5fa43234e8e","0xe754dfbe7c4c4061d089b8e262f6f4c36e563bc0","0x6d6ac32a8a6f8dd666c4b285f414806eb9da2311","0x65261e42c226e4a34256f5f144ae2ea63db5bae4","0xd625f6bdacc9cc7a1b94a521a72fa491c5a4b59b","0x391fa0245f61f19972afe5475ed80f463ebced9a","0xbe3ebf80ffdb8fd45da7134cc93c0f0784a35acd","0x5ed1171e76ca713799e2eaf36689670264678c28","0x09ebacdfddaa0cad9aeec4c0ffba80b22ac4730d","0x0cb435445e6d8ce3ef5ec74d9576d0ddd4d63c1d","0xf69ba366e2ff32497662b987983d31239dc07203","0xd9d26715b341702c2717ab1ebadf39cf710f5af7","0x5c7f14319cedba9f4817b670548ba4b69551aba3","0x0b86f359eeb4ff6f8164133d2ad2055c7f453ff5","0x7c97d912e6341e54eaaaefe47dc9389b8e26fbec","0xc5df7ea69ba57af477f0be13bed0a756b5767237","0x420e316e1bd1ca7915872cd7307623afcb901f73","0x9333c3fa95306f9440789db1b0a2d86ec260e90e","0x351bdbaf6ef77ba62e9b40b3cdfc48e37d27b4e0","0xafea4993ad72ce1b8f48c4a07842f25cad7c75be","0x2a984e5167777e90735aa039782ec1bc3f2896be","0x4180b917bb79ac224b8cc3b3dce06d25e720eb7c","0xf0bb13b306db54a66c6289a5b6c3189848875080","0x12894825457e645a74b7bade4d3e4ca97661c97f","0xd418fe01b1bfb80be1ee36570c0fa95a6bb9d477","0x22be830f6ac2f1410d6737100ddd5d408706ffbe","0xa995b8848d08320166817a2de1562b2f7be0d7ac","0x20332647422806724b55761649331159f31b4cae","0xd51235818724da855d0e9321b080c0860f3003b6","0x64d78970f19e9f1bf66afc0438b2ff5a7f7285c3","0xdad74f947a76c30dea4aab69c95bf56e2fd9fd6b","0xf25f390b9191570b00775939b570e48bd1358344","0x08159df4b23c52e80ec28667cf3fd9059e8f47aa","0x5a072cc216cb53719be4c6cfb775d09b884b691b","0x09e5bbaa835e19646957f4d08abe73ea7f5ba26a","0x281bb677084e987f2df66db11d43dce299cc7c7b","0x91d0d42454416feda13d222e4c903bdf2d040f00","0x23962a9c38be8feb8381af034ede0d610b187230","0x563458038e3309cb0d83f05d749a402569aa287d","0x411e09928a9eb23f2f9df0dda4de71c9fa93ce5d","0xaa4aa08ae9876fb2d5e7f5178d77024dd02c0675","0x16cd21e1c00ea9e38f41fbeec4d9afccbe8a5e70","0x11bf9347dd4cf6492ae17414545ed16f96526b32","0x7e375bac5e5243211312a23b7bd1095db574d69e","0x837c7970f04e62b35021350a1c11f2782b7390bc","0xe58dbe279e37bb99946c5a07baba8e10937b676a","0x2eb586ff0afe3f1d1ac27fa70a0b4fdc64a58388","0xea7d02768ea21c6c59ed4ca81c39492a6eb620d4","0x1f564ca25a41b8c6f41215fc9f195c4c289a0d1b"];
export const EVM_RE = /^0x[0-9a-fA-F]{40}$/;

export type Window = ReturnType<typeof parseEvmWindow>;
export type Reading = { qor: string; window?: Window; windowError?: string; uqor?: bigint; balanceError?: string };

export type RelayerStatus = "live" | "expired" | "none" | "unreadable" | "error" | "loading";

export const STATUS_META: Record<RelayerStatus, { label: string; cls: string; blip: string }> = {
  live: { label: "LIVE", cls: "p-live", blip: "#2bff88" },
  expired: { label: "EXPIRED", cls: "p-exp", blip: "#ff5470" },
  none: { label: "NO WINDOW", cls: "p-none", blip: "#8b93b8" },
  unreadable: { label: "UNREADABLE", cls: "p-none", blip: "#8b93b8" },
  error: { label: "ERROR", cls: "p-none", blip: "#ff5470" },
  loading: { label: "...", cls: "p-none", blip: "#8b93b8" },
};

/** Sort order: the relayers that need attention first. */
export const STATUS_ORDER: Record<RelayerStatus, number> = {
  expired: 0,
  none: 1,
  unreadable: 2,
  error: 2,
  loading: 3,
  live: 4,
};

async function getJson(path: string): Promise<any> {
  const r = await fetch(`/api/rest${path}`);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}

export async function readAccount(evm: string): Promise<Reading> {
  const qor = toQorAddress(evm);
  const [w, b] = await Promise.allSettled([
    getJson(`/qorechain/pqc/v1/evm_window/${qor}`),
    getJson(`/cosmos/bank/v1beta1/balances/${qor}`),
  ]);
  const out: Reading = { qor };
  if (w.status === "fulfilled") out.window = parseEvmWindow(w.value);
  else out.windowError = (w.reason as Error).message;
  if (b.status === "fulfilled") {
    const coin = (b.value.balances ?? []).find((c: any) => c.denom === "uqor");
    out.uqor = BigInt(coin?.amount ?? "0");
  } else out.balanceError = (b.reason as Error).message;
  return out;
}

export const fmtQor = (u?: bigint) =>
  u === undefined ? "?" : `${(Number(u) / 1e6).toLocaleString(undefined, { maximumFractionDigits: 6 })} QOR`;

/** Deterministic 0..1 hash of a string — used to place radar blips. */
export function hash01(s: string, salt = 0): number {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}
