import { randomBytes } from "node:crypto";
import { z } from "zod";
export const SidesSchema = z.number().int().min(2);
function randomIntegerBelow(max) {
    const range = BigInt(max);
    const bits = range.toString(2).length;
    const ceiling = 1n << BigInt(bits);
    const limit = ceiling - (ceiling % range);
    const byteLength = Math.ceil(bits / 8);
    const mask = ceiling - 1n;
    while (true) {
        const raw = BigInt(`0x${randomBytes(byteLength).toString("hex")}`);
        const candidate = raw & mask;
        if (candidate < limit) {
            return Number(candidate % range);
        }
    }
}
export function rollDice(sides) {
    const parsed = SidesSchema.safeParse(sides);
    if (!parsed.success) {
        throw new Error(parsed.error.issues.map((issue) => issue.message).join("; "));
    }
    return randomIntegerBelow(parsed.data) + 1;
}
