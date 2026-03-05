import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { StreamableHTTPTransport } from "@hono/mcp";
import { Hono } from "hono";
import storesData from "../data/stores.json";

type Store = {
  id: string;
  name: string;
  address: string;
  review: number;
  image: string;
  description: string;
};

const allStores: Store[] = storesData;

const fetchStores = async (addressQuery?: string): Promise<Store[]> => {
  if (!addressQuery || addressQuery.trim() === "") {
    return allStores;
  }
  const query = addressQuery.toLowerCase();
  return allStores.filter((s) => s.address.toLowerCase().includes(query));
};

// Read pre-built web assets
const storeListJS = await Bun.file(
  new URL("../../web/dist/store-list.js", import.meta.url)
).text();
const storeListCSS = await Bun.file(
  new URL("../../web/dist/store-list.css", import.meta.url)
).text();

const storeListHTML = `
<div id="store-list-root"></div>
<style>${storeListCSS}</style>
<script>${storeListJS}</script>
`;

const server = new McpServer({
  name: "store-app",
  version: "0.1.0",
});

server.registerResource(
  "store-list-widget",
  "ui://widget/store-list.html",
  {},
  async () => ({
    contents: [
      {
        uri: "ui://widget/store-list.html",
        mimeType: "text/html;profile=mcp-app",
        text: storeListHTML,
        _meta: {
          "openai/widgetDescription": "Simple Store List",
        },
      },
    ],
  })
);

server.registerTool(
  "store-list",
  {
    title: "Show Store List",
    inputSchema: {
      address: z.string().optional(),
    },
    outputSchema: {
      stores: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          address: z.string(),
          review: z.number(),
          image: z.string(),
          description: z.string(),
        })
      ),
    },
    _meta: {
      ui: {
        resourceUri: "ui://widget/store-list.html",
      },
    },
  },
  async (params: { address?: string } | undefined) => {
    const stores = await fetchStores(params?.address);
    return {
      content: [{ type: "text" as const, text: JSON.stringify(stores) }],
      structuredContent: { stores },
    };
  }
);

const transport = new StreamableHTTPTransport();
await server.connect(transport);

const app = new Hono();

app.get("/", (c) => {
  return c.text("Z Coffee MCP Server is running. Connect at /mcp");
});

app.all("/mcp", async (c) => {
  return transport.handleRequest(c);
});

export default {
  port: 3000,
  fetch: app.fetch,
};

console.log("MCP Server running on http://localhost:3000");
