import { createMcpHandler } from "@modelcontextprotocol/server";
import { redirect } from "next/navigation";

import { createVaneMcpServer } from "../_lib/mcp/server";

/**
 * `/mcp`: the MCP server (Streamable HTTP), so coding agents can look up
 * components, blueprints and tokens. Public, read-only and stateless.
 *
 * There are no sessions, so GET and DELETE answer 405, as the protocol asks. A
 * person who opens the address in a browser is sent to the page about it.
 */
const handler = createMcpHandler(createVaneMcpServer);

export function POST(request: Request) {
  return handler.fetch(request);
}

export function GET(request: Request) {
  if (request.headers.get("accept")?.includes("text/html")) redirect("/docs/mcp");
  return new Response("Method not allowed\n", { status: 405, headers: { Allow: "POST" } });
}
