// Vercel serverless proxy: GET-only, allowlisted read paths on the Diana testnet REST API.
// api-testnet.qore.host sends no CORS headers, so the browser calls /api/rest/... instead
// (vercel.json rewrites /api/rest/:path* to /api/proxy?p=:path*).
const UPSTREAM = "https://api-testnet.qore.host";
const BECH32 = "[qpzry9x8gf2tvdw0s3jn54khce6mua7l]";
const ALLOW = [
  new RegExp(`^/qorechain/pqc/v1/evm_window/qor1${BECH32}{38}$`),
  new RegExp(`^/cosmos/bank/v1beta1/balances/qor1${BECH32}{38}$`),
];

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "method not allowed" });
  }
  const path = "/" + String(req.query?.p ?? "").replace(/^\/+/, "");
  if (!ALLOW.some((re) => re.test(path))) {
    return res.status(404).json({ error: "path not allowed" });
  }
  try {
    const up = await fetch(UPSTREAM + path, { headers: { accept: "application/json" } });
    const body = await up.text();
    res.setHeader("content-type", "application/json");
    res.setHeader("cache-control", "no-store");
    return res.status(up.status).send(body);
  } catch {
    return res.status(502).json({ error: "upstream unreachable" });
  }
}
