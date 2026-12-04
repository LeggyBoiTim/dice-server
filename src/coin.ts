import { randomBytes } from "node:crypto";

export type CoinFlipResult = "Heads" | "Tails";

export function flipCoin(): CoinFlipResult {
  return (randomBytes(1)[0] & 1) === 0 ? "Heads" : "Tails";
}
