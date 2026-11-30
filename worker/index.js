// Cloudflare Worker: Kahon's server routes. The app itself is static files in dist/, served by
// Workers Static Assets (wrangler.jsonc); only /api/* and /.well-known/* reach this code.
//
//   /api/files                               attachments and project files in Google Drive
//                                            (src/lib/driveFiles.js)
//   /api/mcp                                 the MCP server, so Claude can work on a person's
//                                            tasks as them (src/lib/mcp.js)
//   /.well-known/oauth-protected-resource    tells MCP clients to sign in with Supabase Auth
//   scheduled()                              the daily cron: Drive cleanup
//
// Settings come from the Worker's variables and secrets (README, "Deploy to Cloudflare").
import { handleFilesGet, handleFilesPost, runFilesCleanup } from '../src/lib/driveFiles.js';
import { MCP_PATH, handleMcpRequest, protectedResourceMetadata } from '../src/lib/mcp.js';

// The same baseline as public/_headers, which only applies to static files.
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
};

const METADATA_PATHS = new Set(['/.well-known/oauth-protected-resource', `/.well-known/oauth-protected-resource${MCP_PATH}`]);

const notAllowed = (methods) => new Response('Method Not Allowed', { status: 405, headers: { Allow: methods } });

function route(request, env) {
  const { pathname } = new URL(request.url);
  const { method } = request;

  if (pathname === '/api/files') {
    if (method === 'GET') return handleFilesGet(request, env);
    if (method === 'POST') return handleFilesPost(request, env);
    return notAllowed('GET, POST');
  }
  if (pathname === MCP_PATH) {
    if (['GET', 'POST', 'DELETE', 'OPTIONS'].includes(method)) return handleMcpRequest(request, env);
    return notAllowed('GET, POST, DELETE, OPTIONS');
  }
  if (METADATA_PATHS.has(pathname)) {
    if (method === 'GET') return protectedResourceMetadata(request, env);
    return notAllowed('GET');
  }
  if (pathname.startsWith('/api/')) {
    return Response.json({ error: 'Not found' }, { status: 404 });
  }
  // Any other /.well-known/ path: the app, as for every unknown path.
  return env.ASSETS.fetch(request);
}

export default {
  async fetch(request, env) {
    const response = await route(request, env);
    const out = new Response(response.body, response);
    for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
      if (!out.headers.has(key)) out.headers.set(key, value);
    }
    return out;
  },

  async scheduled(_controller, env, ctx) {
    ctx.waitUntil(
      runFilesCleanup(env).then(
        (result) => console.log('cron: file cleanup', JSON.stringify(result)),
        (error) => console.error('cron: file cleanup failed:', error),
      ),
    );
  },
};
