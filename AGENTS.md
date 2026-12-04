# AGENTS.md

## Goal
A local MCP server that rolls an any-sided die and returns one result, callable from an Opencode session.

## Tech stack
- TypeScript, Node.js, CommonJS
- `@modelcontextprotocol/sdk` for the MCP server and stdio transport
- Zod for tool input validation
- Opencode local MCP configuration in `opencode.json`

## Architecture
- `src/`
  - `index.ts`: creates the MCP server, registers `roll_dice`, connects the `StdioServerTransport`, handles shutdown
  - `dice.ts`: validates `sides` and returns a uniformly random integer from `1` to `sides`
- `dist/`: compiled JavaScript output (generated, not hand-edited)
- `tsconfig.json`: TypeScript compiler settings
- `package.json`: dependencies, build, and start scripts
- `opencode.json`: registers `dice-server` as a local stdio MCP server
- `AGENTS.md`: project requirements and rules

## TypeScript types
- `RollDiceArgs = { sides: number }`
- `SidesSchema = z.number().int().min(2)` (finite, whole number, at least 2)
- `rollDice(sides: number): number`, where `1 <= result <= sides`
- Tool result: MCP text content containing the numeric result

## Edge cases
- `sides < 2`: return a tool error; never roll or crash.
- Non-number input (string, boolean, `null`, missing, `NaN`, `Infinity`): return a tool error.
- Non-whole number (e.g. `2.5`): return a tool error.
- Unrelated prompt passed to `roll_dice`: ignore free-form text; the tool has only the `sides` number parameter and must not claim to answer unrelated requests.

## Key rules
- Register exactly one tool named `roll_dice` with one required parameter `sides`.
- Describe the tool clearly so an agent maps "throw a 20-sided die" to `sides: 20`.
- Use the official SDK only; never hand-write the MCP wire protocol.
- Keep `stdout` reserved for MCP messages; log diagnostics to `stderr` only.
- Build before starting; Opencode runs the compiled entrypoint over stdio.
- Return clear, structured errors for invalid input and keep the server alive after them.
