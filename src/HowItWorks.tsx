import { motion } from "framer-motion";

const steps = [
  {
    n: "01",
    title: "A relayer holds a classical key",
    body: "MetaMask, Hardhat or any EVM client signs with an ordinary secp256k1 key. On QoreChain that key alone authorises nothing.",
    icon: (
      <svg viewBox="0 0 48 48" className="step-icon" aria-hidden="true">
        <rect x="10" y="20" width="28" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M16 20v-4a8 8 0 0 1 16 0v4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="24" cy="29" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "A window opens — hybrid-signed",
    body: "The account opens a bounded EVM authorisation window with a native-lane message signed by its ML-DSA-87 post-quantum key: blocks, transactions and value, all capped.",
    icon: (
      <svg viewBox="0 0 48 48" className="step-icon" aria-hidden="true">
        <circle cx="24" cy="24" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M24 14v10l7 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M24 4v4M24 40v4M4 24h4M40 24h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "The EVM lane blinks it alive — or dead",
    body: "While the window is live, transactions are admitted. When it expires, the relayer silently stops being able to send — and this board shows it before users notice.",
    icon: (
      <svg viewBox="0 0 48 48" className="step-icon" aria-hidden="true">
        <path d="M24 6l4 12 12 2-9 9 2 13-9-6-9 6 2-13-9-9 12-2z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="24" cy="24" r="4" fill="currentColor" />
      </svg>
    ),
  },
];

/** How the window mechanism works — a custom SVG diagram, no stock art. */
export function HowItWorks() {
  return (
    <section className="how" aria-labelledby="how-title">
      <motion.h2
        id="how-title"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        How a relayer goes dark
      </motion.h2>
      <motion.p
        className="how-sub"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.08 }}
      >
        QoreChain admits an EVM transaction only while the sender has a live authorisation window.
        No window, no send — and nothing in the wallet warns you.
      </motion.p>
      <div className="steps">
        {steps.map((s, i) => (
          <motion.article
            key={s.n}
            className="step card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            <div className="step-head">
              <span className="step-num mono">{s.n}</span>
              {s.icon}
            </div>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            {i < steps.length - 1 && <span className="step-link" aria-hidden="true" />}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
