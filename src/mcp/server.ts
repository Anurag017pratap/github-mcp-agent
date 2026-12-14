
import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createMcpServer } from "./createServer.js";

void serveStdio(() => createMcpServer());

console.error("GitHub MCP Agent stdio server is running");
