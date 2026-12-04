# tasks.md

## Phase 1: Project Setup
1. [ ] Create `tsconfig.json` for a Node.js CommonJS TypeScript build with `src` input, `dist` output, strict mode, and Node types.
2. [ ] Update `package.json` scripts to include `build` (`tsc`), `start` (`node dist/index.js`), and `typecheck` (`tsc --noEmit`), preserving the existing CommonJS setup.
3. [ ] Create the `src/` directory and verify the project structure matches the AGENTS.md architecture.

## Phase 2: Dice Logic
1. [ ] Implement `RollDiceArgs`, `SidesSchema` (`z.number().int().min(2)`), and `rollDice` in `src/dice.ts`.
2. [ ] Ensure `rollDice` returns a uniformly random integer in the range `1..sides` for valid input.
3. [ ] Verify `rollDice` rejects invalid inputs (`< 2`, non-number, `NaN`, `Infinity`, non-integer) with a clear error and does not crash.

## Phase 3: MCP Server
1. [ ] Create `src/index.ts` that initializes an MCP server using `@modelcontextprotocol/sdk` and connects a `StdioServerTransport`.
2. [ ] Register exactly one tool named `roll_dice` with a clear description and one required `sides` parameter validated by Zod.
3. [ ] Implement tool execution to return the roll result as MCP text content and return structured tool errors for invalid `sides`.
4. [ ] Add startup/shutdown handling so diagnostics go to `stderr`, `stdout` stays MCP-only, and the server exits cleanly on `SIGINT`/`SIGTERM`.

## Phase 4: Opencode Integration
1. [ ] Update `opencode.json` to register `dice-server` as a local stdio MCP server using the compiled `dist/index.js` entrypoint.
2. [ ] Confirm the MCP config preserves existing server entries and has `dice-server` enabled.

## Phase 5: Build and Verification
1. [ ] Run `npm run build` and `npm run typecheck`, fixing any TypeScript or SDK integration issues until both pass.
2. [ ] Smoke test the server over stdio with an MCP client: verify tool discovery shows `roll_dice` with `sides`.
3. [ ] Verify valid calls return an integer between `1` and `sides` (including the "throw a 20-sided die" case mapped to `sides: 20`).
4. [ ] Verify invalid calls (`sides < 2`, non-number, missing, `NaN`, `Infinity`, `2.5`) return tool errors and the server remains responsive.
5. [ ] Verify extra unrelated fields alongside valid `sides` do not prevent a correct roll result.
