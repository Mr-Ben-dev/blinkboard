// Hardhat Ignition module for the Blinkboard Counter.
//
// Written from the verified on-chain interface (count/increment/set,
// CountChanged event) — see contracts/README.md. Hardhat is NOT installed in
// this repo; add it (`npm i -D hardhat @nomicfoundation/hardhat-ignition`)
// and this module deploys the Counter to Diana (chain 9800) with the same
// optimizer settings the deployed contract was built with (runs 200).
import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const CounterModule = buildModule("CounterModule", (m) => {
  const counter = m.contract("Counter");
  // No constructor args: the counter starts at 0, exactly like the deployed one.
  return { counter };
});

export default CounterModule;
