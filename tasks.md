# tasks.md

## Phase 1: Project Setup
1. [x] Create `tsconfig.json` for a Node.js ESM (NodeNext) TypeScript build with `src` input, `dist` output, strict mode, and Node types.
2. [x] Update `package.json` scripts to include `build` (`tsc`), `start` (`node dist/index.js`), and `typecheck` (`tsc --noEmit`), and set `"type": "module"` for ESM.
3. [x] Create the `src/` directory and verify the project structure matches the AGENTS.md architecture.

## Phase 2: Dice Logic
1. [x] Implement `RollDiceArgs`, `SidesSchema` (`z.number().int().min(2)`), and `rollDice` in `src/dice.ts`.
2. [x] Ensure `rollDice` returns a uniformly random integer in the range `1..sides` for valid input.
3. [x] Verify `rollDice` rejects invalid inputs (`< 2`, non-number, `NaN`, `Infinity`, non-integer) with a clear error and does not crash.

## Phase 3: MCP Server
1. [x] Create `src/index.ts` that initializes an MCP server using `@modelcontextprotocol/sdk` and connects a `StdioServerTransport`.
2. [x] Register exactly one tool named `roll_dice` with a clear description and one required `sides` parameter validated by Zod.
3. [x] Implement tool execution to return the roll result as MCP text content and return structured tool errors for invalid `sides`.
4. [x] Add startup/shutdown handling so diagnostics go to `stderr`, `stdout` stays MCP-only, and the server exits cleanly on `SIGINT`/`SIGTERM`.

## Phase 4: Opencode Integration
1. [x] Update `opencode.json` to register `dice-server` as a local stdio MCP server using the compiled `dist/index.js` entrypoint.
2. [x] Confirm the MCP config preserves existing server entries and has `dice-server` enabled.

## Phase 5: Build and Verification
1. [x] Run `npm run build` and `npm run typecheck`, fixing any TypeScript or SDK integration issues until both pass.
2. [x] Verify the server over stdio with an MCP client: confirm tool discovery shows `roll_dice` with `sides`.
3. [x] Verify valid calls return an integer between `1` and `sides` (including the "throw a 20-sided die" case mapped to `sides: 20`).
4. [x] Verify invalid calls (`sides < 2`, non-number, missing, `NaN`, `Infinity`, `2.5`) return tool errors and the server remains responsive.
5. [x] Verify extra unrelated fields alongside valid `sides` do not prevent a correct roll result.

## Phase 6: Coin Flip Tool
1. [x] Implement `flipCoin` in a new `src/coin.ts` that returns either `"Heads"` or `"Tails"` with equal probability.
2. [x] Register `flip_coin` in `src/index.ts` with a clear description and no required parameters, returning the result as MCP text content; verify tool discovery lists both tools.
3. [x] Verify `flip_coin` through an MCP client: repeated calls return only `"Heads"` or `"Tails"`, and extra unrelated input fields are ignored.
4. [x] Verify error handling: malformed non-object input for `flip_coin` is rejected with a structured MCP error and the server stays responsive for subsequent `roll_dice` and `flip_coin` calls.
5. [x] Run `npm run build` and `npm run typecheck`, then verify both tools over stdio.
