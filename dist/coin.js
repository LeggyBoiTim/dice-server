import { randomBytes } from "node:crypto";
export function flipCoin() {
    return (randomBytes(1)[0] & 1) === 0 ? "Heads" : "Tails";
}
