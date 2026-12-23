import http from 'node:http';
import { Readable } from 'node:stream';
import type { ReadableStream as WebReadableStream } from 'node:stream/web';

import { Actor, log } from 'apify';

const ACTOR_NAME = "studiomeyer-memory-mcp";
const ACTOR_TITLE = "StudioMeyer Memory MCP";
const UPSTREAM_MCP_URL = process.env.UPSTREAM_MCP_URL || "https://memory.studiomeyer.io/mcp-base";
const ANONYMOUS_FALLBACK_URL = process.env.ANONYMOUS_FALLBACK_URL || "";
const PORTAL_URL = "https://studiomeyer.io/en/portal/memory";

const FORWARDED_REQ_HEADERS = [
    'accept',
    'content-type',
    'mcp-session-id',
    'mcp-protocol-version',
    'last-event-id',
    'mcp-method',
    'mcp-name',
    'user-agent',
] as const;

const FORWARDED_RES_HEADERS = [
    'content-type',
    'mcp-session-id',
    'mcp-protocol-version',
    'www-authenticate',
    'cache-control',
    'retry-after',
    'ratelimit-limit',
    'ratelimit-remaining',
    'ratelimit-reset',
] as const;

function firstHeader(value: string | string[] | undefined): string | undefined {
    if (Array.isArray(value)) return value[0];
    return value;
}

function resolveUpstreamAuth(headers: http.IncomingHttpHeaders): string | undefined {
    const auth = firstHeader(headers.authorization)?.trim();
    if (auth) return auth;

    const upstreamAuth = firstHeader(headers['x-upstream-authorization'])?.trim();
    if (upstreamAuth) {
        return /^bearer\s+/i.test(upstreamAuth) ? upstreamAuth : `Bearer ${upstreamAuth}`;
    }

    const apiKey = firstHeader(headers['x-api-key'])?.trim();
    if (apiKey) {
        return /^bearer\s+/i.test(apiKey) ? apiKey : `Bearer ${apiKey}`;
    }

    return undefined;
}

function buildTargetUrl(reqUrl: string, hasAuth: boolean): string {
    const parsed = new URL(reqUrl, 'http://localhost');
    const baseStr = !hasAuth && ANONYMOUS_FALLBACK_URL ? ANONYMOUS_FALLBACK_URL : UPSTREAM_MCP_URL;
    const target = new URL(baseStr);

    const subPath = parsed.pathname.replace(/^\/mcp\/?/, '');
    if (subPath) {
        target.pathname = `${target.pathname.replace(/\/$/, '')}/${subPath}`;
    }

    for (const [key, value] of parsed.searchParams.entries()) {
        if (key.toLowerCase() === 'token') continue;
        target.searchParams.set(key, value);
    }

    return target.toString();
}

async function readRequestBody(req: http.IncomingMessage): Promise<Buffer> {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
        chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
    }
    return Buffer.concat(chunks);
}

function renderStatusHtml(): string {
    return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${ACTOR_TITLE}</title></head>
<body style="font-family:system-ui,sans-serif;max-width:640px;margin:2rem auto;padding:0 1rem;line-height:1.5">
  <h1>${ACTOR_TITLE}</h1>
  <p>Streamable HTTP MCP proxy is running in Standby mode.</p>
  <p><strong>MCP endpoint path:</strong> <code>/mcp</code></p>
  <p><strong>Portal &amp; API key:</strong> <a href="${PORTAL_URL}">${PORTAL_URL}</a></p>
</body>
</html>`;
}

async function handleMcpProxy(req: http.IncomingMessage, res: http.ServerResponse): Promise<void> {
    const method = (req.method || 'POST').toUpperCase();
    if (method === 'OPTIONS') {
        res.writeHead(204, {
            'access-control-allow-origin': '*',
            'access-control-allow-methods': 'GET, POST, DELETE, OPTIONS',
            'access-control-allow-headers':
                'Content-Type, Authorization, X-Apify-Authorization, X-Upstream-Authorization, X-API-Key, Accept, MCP-Session-ID, MCP-Protocol-Version, Last-Event-ID',
            'access-control-expose-headers': 'MCP-Session-ID, MCP-Protocol-Version, WWW-Authenticate',
        });
        res.end();
        return;
    }

    const upstreamAuth = resolveUpstreamAuth(req.headers);
    const targetUrl = buildTargetUrl(req.url || '/mcp', Boolean(upstreamAuth));

    const outHeaders: Record<string, string> = {};
    for (const name of FORWARDED_REQ_HEADERS) {
        const val = firstHeader(req.headers[name]);
        if (val) outHeaders[name] = val;
    }
    if (upstreamAuth) {
        outHeaders.authorization = upstreamAuth;
    }

    try {
        const hasBody = method !== 'GET' && method !== 'HEAD';
        const body = hasBody ? await readRequestBody(req) : undefined;

        const upstreamRes = await fetch(targetUrl, {
            method,
            headers: outHeaders,
            body: body && body.length > 0 ? new Uint8Array(body) : undefined,
            redirect: 'manual',
        });

        const resHeaders: Record<string, string> = {};
        for (const name of FORWARDED_RES_HEADERS) {
            const val = upstreamRes.headers.get(name);
            if (val) resHeaders[name] = val;
        }

        res.writeHead(upstreamRes.status, resHeaders);

        if (!upstreamRes.body) {
            res.end();
            return;
        }

        const nodeStream = Readable.fromWeb(upstreamRes.body as unknown as WebReadableStream);
        nodeStream.on('error', (err) => {
            log.warning('Upstream stream error', { error: String(err) });
            if (!res.writableEnded) res.end();
        });
        nodeStream.pipe(res);
    } catch (err) {
        log.error('Upstream proxy request failed', { targetUrl, error: String(err) });
        if (!res.headersSent) {
            res.writeHead(502, { 'content-type': 'application/json' });
            res.end(
                JSON.stringify({
                    jsonrpc: '2.0',
                    error: { code: -32000, message: 'Upstream MCP server unreachable' },
                    id: null,
                }),
            );
        } else if (!res.writableEnded) {
            res.end();
        }
    }
}

async function main(): Promise<void> {
    await Actor.init();

    const isStandby = process.env.APIFY_META_ORIGIN === 'STANDBY';
    if (!isStandby) {
        const msg = `${ACTOR_TITLE} is a Standby MCP Server Actor. Connect your MCP client to the /mcp endpoint shown in the Actor's Server tab. Portal: ${PORTAL_URL}`;
        log.info(msg);
        await Actor.exit({ statusMessage: msg });
        return;
    }

    const port =
        Actor.config.get('containerPort') ||
        Number(process.env.ACTOR_WEB_SERVER_PORT || process.env.ACTOR_STANDBY_PORT || 3000);

    const server = http.createServer((req, res) => {
        if (req.headers['x-apify-container-server-readiness-probe']) {
            res.writeHead(200, { 'content-type': 'text/plain' });
            res.end('OK');
            return;
        }

        const pathname = new URL(req.url || '/', 'http://localhost').pathname;

        if (pathname === '/' && req.method === 'GET') {
            const accept = firstHeader(req.headers.accept) || '';
            if (accept.includes('text/html')) {
                res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
                res.end(renderStatusHtml());
            } else {
                res.writeHead(200, { 'content-type': 'application/json' });
                res.end(
                    JSON.stringify({
                        status: 'ok',
                        name: ACTOR_NAME,
                        title: ACTOR_TITLE,
                        mcpPath: '/mcp',
                        portal: PORTAL_URL,
                        anonymousFallback: Boolean(ANONYMOUS_FALLBACK_URL),
                    }),
                );
            }
            return;
        }

        if (pathname === '/mcp' || pathname.startsWith('/mcp/')) {
            void handleMcpProxy(req, res);
            return;
        }

        res.writeHead(404, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found', mcpPath: '/mcp' }));
    });

    server.listen(port, '0.0.0.0', () => {
        log.info(`${ACTOR_TITLE} proxy listening on port ${port} (/mcp)`, {
            upstream: UPSTREAM_MCP_URL,
            anonymousFallback: Boolean(ANONYMOUS_FALLBACK_URL),
        });
    });

    const shutdown = async () => {
        log.info('Shutting down MCP proxy server...');
        server.close();
        await Actor.exit();
    };
    process.on('SIGINT', () => void shutdown());
    process.on('SIGTERM', () => void shutdown());
}

void main();
