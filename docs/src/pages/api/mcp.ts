import type { APIRoute } from 'astro';
import { createMcpHandler, McpServer } from '@modelcontextprotocol/server';
import { registerSearchTool, registerSourceTools } from 'fumadocs-core/mcp';
import { createFromSource } from 'fumadocs-core/search/server';
import { docsLlms, source } from '@/lib/source';

// shared by requests, the index is built on the first search
const search = createFromSource(source);

const handler = createMcpHandler(() => {
  const mcp = new McpServer(
    {
      name: 'docs',
      version: '1.0.0',
    },
    // the tools never change, a stream to watch them would hold a serverless function open
    { capabilities: { tools: { listChanged: false } } },
  );

  registerSourceTools(mcp, source, docsLlms);
  registerSearchTool(mcp, search);

  return mcp;
});

export const prerender = false;

export const GET: APIRoute = async ({ request }) => handler.fetch(request);

export const POST: APIRoute = async ({ request }) => handler.fetch(request);

export const DELETE: APIRoute = async ({ request }) => handler.fetch(request);
