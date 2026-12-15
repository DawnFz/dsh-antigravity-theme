/**
 * Host half of the `dsh-antigravity-theme` bundle.
 *
 * Keeps `inject = []` so minimal or headless profiles load cleanly without
 * requiring Web GUI services. When the host webserver is present:
 * 1. Aligns the pre-paint canvas background with Antigravity's `#FAFAFA`
 *    (light) / `#131313` (dark) surface while respecting the user's persisted
 *    light, dark, or system preference set by `@deepseek-ai/dsh-client-ui-theme`.
 * 2. Serves the bundled self-hosted SIL OFL fonts (`InterVariable.woff2` and
 *    `JetBrainsMono*Variable.woff2`) at `/dsh-antigravity-theme/fonts/<file>`.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const name = 'antigravity-theme';
export const inject = [];

const PACKAGE_ROOT = dirname(fileURLToPath(import.meta.url));
const FONTS_DIR = join(PACKAGE_ROOT, 'fonts');
export const FONT_ROUTE_PREFIX = '/dsh-antigravity-theme/fonts';

const ALLOWED_FONTS = Object.freeze({
  'InterVariable.woff2': 'font/woff2',
  'JetBrainsMonoVariable.woff2': 'font/woff2',
  'JetBrainsMonoItalicVariable.woff2': 'font/woff2',
});

const LIGHT_PREPAINT = 'body{background-color:#fafafa;--dsh-boot-bg:#fafafa}';
const DARK_PREPAINT = 'body{background-color:#131313;--dsh-boot-bg:#131313}';
const SYSTEM_PREPAINT = `${LIGHT_PREPAINT}@media(prefers-color-scheme:dark){${DARK_PREPAINT}}`;
const RUNTIME_PREPAINT =
  'html[data-ds-theme-source] body:not([data-ds-dark-theme]){background-color:#fafafa;--dsh-boot-bg:#fafafa}'
  + 'body[data-ds-dark-theme]{background-color:#131313;--dsh-boot-bg:#131313}';

/**
 * Derive a matching pre-paint stylesheet from the boot-theme style already
 * prepended by `dsh-client-ui-theme`, preventing white flashes in dark mode.
 * @param table - Host webserver index-injection list.
 * @returns CSS text safe to append after the built-in boot style.
 */
export function buildPrepaintStyle(table) {
  const bootStyle = Array.isArray(table)
    ? table.find((item) => item?.kind === 'style' && typeof item.text === 'string' && item.text.includes('--dsh-boot-bg'))
    : undefined;
  const text = bootStyle?.text ?? '';
  if (text.includes('prefers-color-scheme:dark') || text.includes('prefers-color-scheme: dark')) {
    return `${SYSTEM_PREPAINT}${RUNTIME_PREPAINT}`;
  }
  if (text.includes('color-scheme:dark') || text.includes('color-scheme: dark')) {
    return `${DARK_PREPAINT}${RUNTIME_PREPAINT}`;
  }
  if (text.includes('color-scheme:light') || text.includes('color-scheme: light')) {
    return `${LIGHT_PREPAINT}${RUNTIME_PREPAINT}`;
  }
  return `${SYSTEM_PREPAINT}${RUNTIME_PREPAINT}`;
}

/**
 * Register a strictly allow-listed anonymous static font WebResourceRoute on
 * the host webserver when available (supporting HTTP, Electron dsh-app://
 * forwarding, and in-process readResource), fully unregistered on plugin unload.
 */
function registerFontRoutes(ctx, scope) {
  const server = scope?.webServer;
  if (!server || typeof server.register !== 'function') return;

  const cache = new Map();
  const handleResource = async (request) => {
    const method = (request?.method ?? 'GET').toUpperCase();
    if (method !== 'GET' && method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    let pathname = '';
    try {
      pathname = new URL(request?.url ?? '/', 'http://local').pathname;
    } catch {
      return new Response(null, { status: 400 });
    }
    const sub = pathname.startsWith(FONT_ROUTE_PREFIX)
      ? pathname.slice(FONT_ROUTE_PREFIX.length)
      : '';
    const filename = sub.startsWith('/') ? sub.slice(1) : '';
    const contentType = filename && !filename.includes('/') && Object.hasOwn(ALLOWED_FONTS, filename)
      ? ALLOWED_FONTS[filename]
      : undefined;
    if (!contentType) {
      return new Response(null, { status: 404 });
    }
    let buf = cache.get(filename);
    if (!buf) {
      try {
        buf = readFileSync(join(FONTS_DIR, filename));
        cache.set(filename, buf);
      } catch (err) {
        ctx?.logger?.warn?.(`dsh-antigravity-theme: font "${filename}" unreadable: ${String(err)}`);
        return new Response(null, { status: 404 });
      }
    }
    return new Response(method === 'HEAD' ? null : buf, {
      status: 200,
      headers: {
        'content-type': contentType,
        'content-length': String(buf.byteLength),
        'cache-control': 'public, max-age=86400',
        'x-content-type-options': 'nosniff',
      },
    });
  };

  const mount = () => {
    try {
      const dispose = server.register({
        kind: 'prefix',
        path: FONT_ROUTE_PREFIX,
        auth: 'anonymous',
        resource: handleResource,
      });
      return () => {
        cache.clear();
        if (typeof dispose === 'function') dispose();
      };
    } catch (err) {
      ctx?.logger?.warn?.(`dsh-antigravity-theme: font route unavailable: ${String(err)}`);
      return () => { cache.clear(); };
    }
  };

  if (typeof scope?.effect === 'function') {
    scope.effect(mount, 'antigravity-theme: static fonts route');
  } else {
    mount();
  }
}

/**
 * Attach optional pre-paint boot CSS and self-hosted font routes when the host
 * webserver service is present.
 * @param ctx - Host Cordis plugin context.
 */
export function apply(ctx) {
  if (!ctx || typeof ctx !== 'object') return;
  if (typeof ctx.on === 'function') {
    ctx.on('webserver/index-inject', (table) => {
      if (!Array.isArray(table)) return;
      table.push({ kind: 'style', text: buildPrepaintStyle(table) });
    });
  }
  if (typeof ctx.inject === 'function') {
    ctx.inject(['webServer'], (scope) => {
      registerFontRoutes(ctx, scope);
    });
  } else if (ctx.webServer) {
    registerFontRoutes(ctx, ctx);
  }
}
