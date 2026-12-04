import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { flipCoin } from "./coin.js";
import { rollDice, SidesSchema } from "./dice.js";
const server = new McpServer({
    name: "dice-server",
    version: "1.0.0",
});
server.registerTool("roll_dice", {
    title: "Roll Dice",
    description: "Roll a die with the given number of sides and return the result. Use this for requests such as 'throw a 20-sided die' (sides: 20).",
    inputSchema: {
        sides: SidesSchema.describe("Whole number of die sides, at least 2."),
    },
}, ({ sides }) => {
    try {
        return {
            content: [{ type: "text", text: String(rollDice(sides)) }],
        };
    }
    catch (error) {
        return {
            content: [
                {
                    type: "text",
                    text: error instanceof Error ? error.message : "Failed to roll dice.",
                },
            ],
            isError: true,
        };
    }
});
server.registerTool("flip_coin", {
    title: "Flip Coin",
    description: "Flip a coin and return either Heads or Tails. Use this for requests such as 'flip a coin'.",
    inputSchema: {},
}, () => {
    return {
        content: [{ type: "text", text: flipCoin() }],
    };
});
async function start() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
}
let shuttingDown = false;
async function shutdown(signal) {
    if (shuttingDown)
        return;
    shuttingDown = true;
    console.error(`Received ${signal}, shutting down dice server.`);
    try {
        if (server.isConnected()) {
            await server.close();
        }
    }
    catch (error) {
        console.error("Failed to close dice server cleanly:", error);
    }
    process.exit(0);
}
process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
start().catch((error) => {
    console.error("Failed to start dice server:", error);
    process.exit(1);
});
