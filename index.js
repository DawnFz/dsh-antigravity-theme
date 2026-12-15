/**
 * Host half of the `dsh-antigravity-theme` bundle.
 *
 * Keeps `inject = []` so minimal or headless profiles load cleanly without
 * requiring Web GUI services. When the host webserver renders the initial HTML
 * shell, aligns the pre-paint canvas background with Antigravity's `#FAFAFA`
 * (light) / `#131313` (dark) surface while respecting the user's persisted
 * light, dark, or system preference set by `@deepseek-ai/dsh-client-ui-theme`.
 */
export const name = 'antigravity-theme';
export const inject = [];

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
 * Attach optional pre-paint boot CSS when the host webserver event is present.
 * @param ctx - Host Cordis plugin context.
 */
export function apply(ctx) {
  if (typeof ctx?.on !== 'function') return;
  ctx.on('webserver/index-inject', (table) => {
    if (!Array.isArray(table)) return;
    table.push({ kind: 'style', text: buildPrepaintStyle(table) });
  });
}
