import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function readText(rel) {
  return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

function readJson(rel) {
  return JSON.parse(readText(rel));
}

test('package.json satisfies DSH bundle & client manifest contract', () => {
  const pkg = readJson('package.json');
  assert.equal(pkg.name, 'dsh-antigravity-theme');
  assert.match(pkg.description, /^Google Antigravity 风格的 DSH 主题插件/u, 'the package fallback description shown on DSH cards must be Chinese');
  assert.doesNotMatch(pkg.description, /^Google Antigravity inspired/u);
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.icon, './icon.svg');
  assert.equal(pkg.engines?.dsh, '^0.4.0-rc.1');
  assert.equal(pkg.dsh?.manifestVersion, 1);
  assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml');
  assert.equal(pkg.dsh?.client?.platform, 'web');
  assert.equal(pkg.dsh?.client?.immediately, true);
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-renderer'));
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-model-selection'));
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-settings-general'));

  for (const key of ['.', './client', './locale/*.json', './fonts/*', './icon', './cordis.patch.yml', './package.json']) {
    assert.ok(pkg.exports?.[key], `missing export ${key}`);
  }

  for (const rel of [
    'index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'LICENSE', 'THIRD_PARTY_NOTICES.md',
    'fonts/InterVariable.woff2', 'fonts/JetBrainsMonoVariable.woff2', 'fonts/JetBrainsMonoItalicVariable.woff2', 'fonts/OFL.txt',
  ]) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `missing file ${rel}`);
  }

  const patch = readText('cordis.patch.yml');
  assert.match(patch, /name:\s*['"]?dsh-antigravity-theme['"]?/);
});

test('localized display metadata, icon.svg, and detail previews satisfy DSH artwork rules', () => {
  for (const [locale, expectedDetail] of [['en', 'docs/DETAIL.md'], ['zh', 'docs/DETAIL.zh.md']]) {
    const data = readJson(`locale/${locale}.json`);
    assert.ok(typeof data.meta?.title === 'string' && data.meta.title.length > 0);
    assert.ok(typeof data.meta?.description === 'string' && data.meta.description.length > 20);
    assert.equal(data.meta?.detail, expectedDetail);

    const detailContent = readText(expectedDetail).trim();
    const lines = detailContent.split(/\r?\n/).filter(Boolean);
    assert.equal(lines.length, 1, `${expectedDetail} should be a single image line`);
    const imgMatch = lines[0].match(/^!\[.+?\]\((.+?)\)$/);
    assert.ok(imgMatch, `${expectedDetail} must contain a markdown image link`);
    const imgPath = path.join(ROOT, path.dirname(expectedDetail), imgMatch[1]);
    assert.ok(fs.existsSync(imgPath), `referenced preview image missing: ${imgPath}`);
  }

  const iconSvg = readText('icon.svg');
  assert.ok(Buffer.byteLength(iconSvg, 'utf8') <= 256 * 1024);
  assert.match(iconSvg, /<svg\b[^>]*width="36"[^>]*height="36"[^>]*viewBox="0 0 36 36"/);
  assert.doesNotMatch(iconSvg, /<(script|style|text|image|foreignObject)\b/i);
  assert.doesNotMatch(iconSvg, /\bon[a-z]+\s*=/i);

  const previewSvg = readText('docs/preview.svg');
  assert.ok(Buffer.byteLength(previewSvg, 'utf8') <= 1024 * 1024);
  assert.match(previewSvg, /<svg\b[^>]*width="640"[^>]*height="300"[^>]*viewBox="0 0 640 300"/);
  assert.doesNotMatch(previewSvg, /<(script|style|text|foreignObject)\b/i);
  assert.doesNotMatch(previewSvg, /\bon[a-z]+\s*=/i);
});

test('host index.js respects light, dark, and system pre-paint boot styles without flashing', async () => {
  const hostMod = await import(`file://${path.join(ROOT, 'index.js').replace(/\\/g, '/')}`);
  assert.equal(hostMod.name, 'antigravity-theme');
  assert.deepEqual(hostMod.inject, []);
  assert.doesNotThrow(() => hostMod.apply(undefined));
  assert.doesNotThrow(() => hostMod.apply({}));

  const handlers = new Map();
  hostMod.apply({
    on(event, fn) {
      handlers.set(event, fn);
    },
  });
  assert.ok(handlers.has('webserver/index-inject'));
  const injectHandler = handlers.get('webserver/index-inject');

  // Explicit dark preference must NOT emit light body background before body script runs
  const darkTable = [{ kind: 'style', text: ':root{color-scheme:dark}body{background-color:#151517;--dsh-boot-bg:#151517}' }];
  injectHandler(darkTable);
  assert.equal(darkTable.length, 2);
  assert.ok(darkTable[1].text.startsWith('body{background-color:#131313;--dsh-boot-bg:#131313}'));

  // Explicit light preference emits light body background
  const lightTable = [{ kind: 'style', text: ':root{color-scheme:light}body{background-color:#fff;--dsh-boot-bg:#fff}' }];
  injectHandler(lightTable);
  assert.ok(lightTable[1].text.startsWith('body{background-color:#fafafa;--dsh-boot-bg:#fafafa}'));

  // System preference preserves prefers-color-scheme:dark media query
  const sysTable = [{
    kind: 'style',
    text: ':root{color-scheme:light}body{background-color:#fff;--dsh-boot-bg:#fff}@media(prefers-color-scheme:dark){:root{color-scheme:dark}body{background-color:#151517;--dsh-boot-bg:#151517}}',
  }];
  injectHandler(sysTable);
  assert.match(sysTable[1].text, /@media\(prefers-color-scheme:dark\)\{body\{background-color:#131313/);

  // Optional static font route serves allow-listed OFL woff2 files safely and cleans up
  let registeredRoute = null;
  let routeDisposed = false;
  const hostCleanups = [];
  hostMod.apply({
    on() {},
    inject(deps, cb) {
      assert.deepEqual(deps, ['webServer']);
      cb({
        webServer: {
          register(route) {
            registeredRoute = route;
            return () => { routeDisposed = true; };
          },
        },
        effect(fn) {
          const d = fn();
          if (typeof d === 'function') hostCleanups.push(d);
        },
      });
    },
  });
  assert.ok(registeredRoute, 'expected font prefix route registration');
  assert.equal(registeredRoute.kind, 'prefix');
  assert.equal(registeredRoute.path, '/dsh-antigravity-theme/fonts');
  assert.equal(registeredRoute.auth, 'anonymous', 'static font route must be anonymous for Electron/Web/tunnel reads');
  assert.equal(typeof registeredRoute.resource, 'function', 'font route must use DSH WebResourceRoute');

  const callRoute = (method, path) =>
    registeredRoute.resource(new Request(`http://127.0.0.1${path}`, { method }));

  const okGet = await callRoute('GET', '/dsh-antigravity-theme/fonts/InterVariable.woff2');
  assert.equal(okGet.status, 200);
  assert.equal(okGet.headers.get('content-type'), 'font/woff2');
  const getBytes = await okGet.arrayBuffer();
  assert.ok(getBytes.byteLength > 10000);

  const okHead = await callRoute('HEAD', '/dsh-antigravity-theme/fonts/JetBrainsMonoVariable.woff2');
  assert.equal(okHead.status, 200);
  assert.equal(okHead.body, null);

  assert.equal((await callRoute('GET', '/dsh-antigravity-theme/fonts/../package.json')).status, 404);
  assert.equal((await callRoute('GET', '/dsh-antigravity-theme/fonts/OFL.txt')).status, 404);
  assert.equal((await callRoute('POST', '/dsh-antigravity-theme/fonts/InterVariable.woff2')).status, 405);

  for (const fn of hostCleanups) fn();
  assert.equal(routeDisposed, true, 'font route must unregister on dispose');
});

test('client.js registers valid light/dark tokens, scoped CSS, brand slots, settings row, and cleans up completely', () => {
  const source = readText('client.js');

  const attrs = new Map();
  const appendedStyles = [];
  const storage = new Map();
  const mediaListeners = new Set();
  const documentListeners = new Map();
  const reducedMotion = {
    matches: false,
    addEventListener(type, listener) { assert.equal(type, 'change'); mediaListeners.add(listener); },
    removeEventListener(type, listener) { assert.equal(type, 'change'); mediaListeners.delete(listener); },
  };

  const fakeHead = {
    append(el) {
      el.parentNode = fakeHead;
      appendedStyles.push(el);
    },
  };

  function makeFakeNode(tag, attrsInit = {}, childrenInit = []) {
    const nodeAttrs = new Map(Object.entries(attrsInit));
    const node = {
      tagName: tag.toUpperCase(),
      localName: tag.toLowerCase(),
      id: attrsInit.id ?? '',
      parentNode: null,
      childNodes: [...childrenInit],
      get attributes() {
        return [...nodeAttrs.entries()].map(([name, value]) => ({ name, value }));
      },
      setAttribute(k, v) {
        nodeAttrs.set(k, String(v));
        if (k === 'id') node.id = String(v);
      },
      getAttribute(k) { return nodeAttrs.get(k) ?? null; },
      appendChild(child) {
        child.parentNode = node;
        node.childNodes.push(child);
        return child;
      },
      cloneNode() {
        const cloned = makeFakeNode(tag, Object.fromEntries(nodeAttrs), node.childNodes.map((c) => c.cloneNode(true)));
        cloned.id = node.id;
        return cloned;
      },
      replaceWith(next) {
        const idx = spriteSymbols.indexOf(node);
        if (idx >= 0) spriteSymbols[idx] = next;
      },
    };
    return node;
  }

  const spriteSymbols = [
    makeFakeNode('symbol', { id: 'dsw-icon-new-chat-outline-regular', 'data-orig': 'yes' }),
    makeFakeNode('symbol', { id: 'dsw-icon-plugin-pinwheel-outline-regular', 'data-orig': 'yes' }),
    makeFakeNode('symbol', { id: 'dsw-icon-panel-left-outline-regular', 'data-orig': 'yes' }),
    makeFakeNode('symbol', { id: 'dsw-icon-ellipsis-outline-regular', 'data-orig': 'yes' }),
  ];

  const fakeSprite = {
    querySelector(sel) {
      const m = sel.match(/^#(.+)$/);
      if (!m) return null;
      return spriteSymbols.find((s) => s.id === m[1]) ?? null;
    },
  };

  const fakeDocument = {
    visibilityState: 'visible',
    addEventListener(type, listener) { documentListeners.set(type, listener); },
    removeEventListener(type, listener) {
      if (documentListeners.get(type) === listener) documentListeners.delete(type);
    },
    documentElement: {
      setAttribute(k, v) { attrs.set(k, String(v)); },
      removeAttribute(k) { attrs.delete(k); },
      getAttribute(k) { return attrs.get(k) ?? null; },
    },
    head: fakeHead,
    body: {},
    querySelector(sel) {
      if (sel === 'svg[data-dsh-icon-sprite]') return fakeSprite;
      return null;
    },
    createElementNS(_ns, tag) {
      return makeFakeNode(tag);
    },
    importNode(node) {
      return node.cloneNode(true);
    },
    createElement(tag) {
      const elAttrs = new Map();
      const el = {
        tagName: tag.toUpperCase(),
        parentNode: null,
        textContent: '',
        setAttribute(k, v) { elAttrs.set(k, String(v)); },
        getAttribute(k) { return elAttrs.get(k) ?? null; },
        remove() {
          const i = appendedStyles.indexOf(el);
          if (i >= 0) appendedStyles.splice(i, 1);
          el.parentNode = null;
        },
      };
      return el;
    },
  };

  class FakeDOMParser {
    parseFromString(markup) {
      const vb = markup.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 16 16';
      return {
        documentElement: makeFakeNode('svg', { viewBox: vb, fill: 'none' }, [makeFakeNode('path', { d: 'M0 0' })]),
      };
    }
  }

  const loaded = [];
  const sandbox = {
    window: {
      __ModuleLoader__: {
        load(entry) {
          loaded.push(entry);
        },
      },
      matchMedia: () => reducedMotion,
      localStorage: {
        getItem(k) { return storage.has(k) ? storage.get(k) : null; },
        setItem(k, v) { storage.set(k, String(v)); },
      },
    },
    document: fakeDocument,
    DOMParser: FakeDOMParser,
    CSS: { escape: value => String(value) },
    URL,
    Object,
    Set,
    Map,
    Array,
    Boolean,
    String,
    Math,
    JSON,
  };

  vm.runInNewContext(source, sandbox, { filename: 'client.js' });
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].id, 'dsh-antigravity-theme');

  let idSeq = 0;
  const requiredModules = [];
  const mockReact = {
    createElement(type, props, ...children) {
      return { type, props: props ?? {}, children };
    },
    useState(init) {
      return [typeof init === 'function' ? init() : init, () => {}];
    },
    useMemo(fn) {
      return fn();
    },
    useEffect() {},
    useLayoutEffect() {},
    useRef(initial) {
      return { current: initial };
    },
    useId() {
      idSeq += 1;
      return `:r${idSeq}:`;
    },
  };

  const plugin = loaded[0].factory((id) => {
    requiredModules.push(id);
    if (id === 'react') return mockReact;
    throw new Error(`unexpected require("${id}")`);
  });

  assert.deepEqual(requiredModules, ['react']);
  assert.equal(appendedStyles.length, 0, 'factory must not mutate DOM before apply()');
  assert.equal(attrs.size, 0, 'factory must not touch documentElement before apply()');
  assert.deepEqual([...plugin.inject], ['theme', 'slots', 'locale']);

  const effectCleanups = [];
  const activeTokens = new Map();
  const activeLocales = new Map();
  const activeSlotRegs = new Map();
  const modelDirectoryState = {
    groups: [
      { id: 'openrouter', name: 'OpenRouter', models: [
        { id: 'deepseek-v4.1-flash', name: 'DeepSeek V4.1 Flash' },
        { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro' },
      ] },
      { id: 'local', name: 'Local', models: [{ id: 'my-custom-7b', name: 'My Custom 7B' }] },
    ],
  };
  const modelDirectory = { getSnapshot: () => modelDirectoryState, subscribe: () => () => {} };

  const ctx = {
    logger: { warn(msg) { throw new Error(`unexpected warning: ${msg}`); } },
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === 'function') effectCleanups.push(cleanup);
      return () => { if (typeof cleanup === 'function') cleanup(); };
    },
    locale: {
      register(ns, dicts) {
        activeLocales.set(ns, dicts);
        return () => { activeLocales.delete(ns); };
      },
    },
    inject(services, callback) {
      assert.equal(services.length, 1);
      assert.equal(services[0], 'modelDirectories');
      callback({
        modelDirectories: { directoryFor: () => modelDirectory },
        effect: fn => {
          const cleanup = fn();
          if (typeof cleanup === 'function') effectCleanups.push(cleanup);
        },
        slots: ctx.slots,
      });
    },
    theme: {
      overrideTokens(src, tokens) {
        assert.equal(typeof src, 'string');
        assert.ok(src.length > 0);
        const entries = Object.entries(tokens);
        assert.ok(entries.length >= 60, `expected rich token set, got ${entries.length}`);
        for (const [name, pair] of entries) {
          assert.match(name, /^--dsw-/, `token must be a --dsw-* custom property: ${name}`);
          assert.equal(typeof pair, 'object', `${name} must map to { light, dark }`);
          assert.equal(typeof pair.light, 'string', `${name}.light must be string`);
          assert.equal(typeof pair.dark, 'string', `${name}.dark must be string`);
        }
        // Info button accent must be chromatic in both modes so disabling monoSend restores accent blue
        assert.notEqual(tokens['--dsw-alias-button-info-fill'].light, '#141416');
        activeTokens.set(src, tokens);
        return () => { activeTokens.delete(src); };
      },
    },
    slots: {
      inject(slotName, cb) {
        const disposer = cb();
        return () => { if (typeof disposer === 'function') disposer(); };
      },
      register(options, component) {
        const key = `${options.name}:${options.id ?? options.key ?? 'single'}`;
        activeSlotRegs.set(key, { options, component });
        return () => { activeSlotRegs.delete(key); };
      },
    },
  };

  plugin.apply(ctx);

  assert.ok(activeTokens.has('dsh-antigravity-theme'));
  assert.ok(activeLocales.has('antigravity-theme'));
  const dicts = activeLocales.get('antigravity-theme');
  assert.deepEqual(Object.keys(dicts.en).sort(), Object.keys(dicts.zh).sort());

  assert.equal(appendedStyles.length, 1);
  const cssText = appendedStyles[0].textContent;
  const cssNoComments = cssText.replace(/\/\*[\s\S]*?\*\//g, '');
  assert.equal((cssText.match(/\{/g) || []).length, (cssText.match(/\}/g) || []).length, 'CSS braces must be balanced');
  const reducedCss = cssNoComments.slice(cssNoComments.lastIndexOf('@media (prefers-reduced-motion: reduce)'));
  for (const [tag, suffix] of [['button', '_trigger'], ['select', '_select']]) {
    const selector = `[data-composer-card] ${tag}[class*='${suffix}']:not([data-slot='conversation.input.model'] ${tag})`;
    assert.ok(reducedCss.includes(selector), `reduced motion must match the specificity of ${tag} transitions`);
  }

  // Regression assertions covering layout framing, composer, icons, and accessibility contracts
  assert.doesNotMatch(cssNoComments, /(?<!\[data-slot='root'\] > )\[class\*='_frame'\]/, '_frame must be scoped strictly to AppFrame root');
  assert.doesNotMatch(cssNoComments, /(?<!button)\[class\*='_newSession'\]/, '_newSession must match button only, not nested wrappers');
  assert.doesNotMatch(cssNoComments, /\[data-phase\]\s*>\s*header\[data-window-drag\]/, 'header is wrapped in conversation.header slot and cannot use direct child >');
  assert.doesNotMatch(cssNoComments, /\[data-phase\]\s*>\s*\[data-conversation-content\]/, 'conversation content is wrapped in factory slot and cannot use direct child >');
  assert.match(cssNoComments, /button\[class\*='_trigger'\]:not\(\[class\*='_rail'\]\)/, 'settings trigger must target button only');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.dock'\] > \[data-slot-item\] > \*/, 'hero tray check must inspect children inside [data-slot-item]');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.model'\]\[data-plugin='@deepseek-ai\/dsh-client-ui-model-selection'\] > :not\(\[data-slot-item\]\)/, 'native model seat order must not style third-party selector replacements');
  assert.match(cssNoComments, /_modelOption'\]\):hover:not\(:disabled\)/, 'hover styling must not compete with keyboard-highlighted model rows');
  assert.ok(cssNoComments.includes("button[class*='_trigger']:not([data-slot='conversation.input.model'] button)"), 'global trigger styles must exclude model selector replacement content');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.model'\] > \[data-slot-item\]\[data-plugin='@deepseek-ai\/dsh-client-ui-model-selection'\] > \*\s*\{\s*order:\s*20;/, 'native model selector list item must be ordered without touching replacements');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.permission'\] > :not\(\[data-slot-item\]\)/, 'permission selector single-slot child must be ordered to right side of composer toolbar');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.permission'\] > \[data-slot-item\] > \*\s*\{\s*order:\s*70;/, 'permission selector must be ordered to right side of composer toolbar');
  assert.match(cssNoComments, /\[data-conversation-content\]\[data-conversation-variant='main'\]/, 'top titlebar card framing must target main conversation content only');
  assert.match(cssNoComments, /\[class\*='_headerCorner'\]\s*\{[^}]*margin-right:\s*0;/, 'top titlebar headerCorner must clear negative right margin');
  assert.doesNotMatch(cssNoComments, /-webkit-app-region:\s*drag\b/, 'never set -webkit-app-region: drag in centerCol header; AppFrame .frame::before owns window drag and a drag region after .sidebarCol breaks collapsed Windows toggle/newSession clicks');
  assert.match(cssNoComments, /\[data-windows-titlebar\]:not\(\[data-fullscreen\]\)[^\{]*\[data-sidebar-collapsed\][^\{]*header\[data-window-drag\]\s*\{[^}]*margin-inline-start:/, 'collapsed Windows header must offset via margin-inline-start so it never overlaps fixed top-left controls');
  assert.match(cssNoComments, /--dsh-windows-menu-start:\s*78px;/, 'Windows top-left Antigravity logo must reserve menu start clearance when expanded');
  assert.match(cssNoComments, /--dsh-windows-menu-start:\s*112px;/, 'Windows top-left Antigravity logo must reserve menu start clearance when collapsed');
  assert.match(cssNoComments, /header\[data-window-drag\]\s*\[class\*='_tabs'\]\s*>\s*\*\s*\{[^}]*opacity:\s*0;[^}]*pointer-events:\s*none;/, 'inline header view tabs must hide at rest and reveal on hover/focus');
  assert.match(cssNoComments, /@font-face\{font-family:'Antigravity Inter'/, 'bundled Inter font-face must be emitted');
  assert.match(cssNoComments, /@font-face\{font-family:'Antigravity Mono'/, 'bundled JetBrains Mono font-face must be emitted');
  assert.match(cssNoComments, /--dsh-font-family-text-default:/, 'fonts must override default fallback variable without clobbering user custom font choice');
  assert.match(cssNoComments, /\[data-chat-running\] \[class\*='_runningIcon'\]::before/, 'running status must replace whale tail with floating Antigravity A');
  assert.match(cssNoComments, /\[data-ag-markdown='1'\] \[data-chat-flow\] \[class\*='_markdown'\]/, 'Antigravity Markdown rules must be scoped to chat markdown');
  assert.match(cssNoComments, /\[data-ag-hide-win-menu='1'\]\[data-windows-titlebar\] body > div\[data-windows-menu\]/, 'Windows App/Edit menu hide rule must be cleanly toggleable');
  assert.match(cssNoComments, /--ag-top-brand-fg:\s*#3f3f46;/, 'top-left Antigravity A mark must match charcoal #3f3f46 in light mode');
  assert.match(cssNoComments, /--ag-views-more-mask:\s*url\([^)]*M4\.4 6\.2L8 9\.8L11\.6 6\.2/, 'left view-tabs overflow button must use crisp downward chevron mask');
  assert.match(cssNoComments, /button\[class\*='_viewsMore'\]::before/, 'left view-tabs overflow button must render custom mask icon');
  assert.match(cssNoComments, /button\[class\*='_remove'\]::before\s*\{[^}]*--ag-remove-x-mask/, 'attachment remove badge must use slender cross mask instead of chunky fill icon');
  assert.match(cssNoComments, /button\[class\*='_remove'\]\s*\{[^}]*width:\s*16px;[^}]*height:\s*16px;/);
  assert.match(cssNoComments, /button\[class\*='_remove'\]::before\s*\{[^}]*width:\s*12px;[^}]*height:\s*12px;[^}]*center \/ contain no-repeat;/,
    'even-sized mask leaves an integral 2px inset inside the 16px button');
  assert.match(cssNoComments, /--ag-remove-x-mask:\s*url\([^)]*viewBox='0 0 12 12'[^)]*M3\.6 3\.6L8\.4 8\.4M8\.4 3\.6L3\.6 8\.4/,
    'center both diagonals on (6, 6) without enlarging the cross');
  assert.doesNotMatch(cssNoComments, /button\[class\*='_remove'\]:hover\s*\{[^}]*transform:\s*scale\(/, 'attachment remove badge hover must not scale to avoid 1px subpixel jump');
  assert.match(cssNoComments, /\[role='group'\]\[class\*='_rail'\]\s*\{[^}]*padding:\s*7px 7px 1px 1px;/, 'attachment rail must pad top/right so floating remove pill shadow is never clipped');
  assert.match(cssNoComments, /button\[class\*='_primary'\]:has\(> svg > rect\)::before\s*\{[^}]*width:\s*10px;[^}]*height:\s*10px;[^}]*border-radius:\s*1\.5px;/, 'stop button must use pixel-snapped 10x10 coral-red square');
  assert.match(cssNoComments, /button\[class\*='_primary'\]:has\(> svg > rect\)\s*\{\s*order:\s*95;/, 'stop button must sit to the right of send button during concurrent input');
  assert.match(cssNoComments, /button\[class\*='_primary'\]:not\(\[data-sending\]\):not\(:has\(> svg > rect\)\):not\(:has\(> svg > use\)\)::before/, 'send arrow must replace only send icon without hiding spinner, stop, or retry icons');
  assert.match(cssNoComments, /--ag-send-disabled-bg:\s*#e5e6eb;/, 'disabled send button must be visibly light gray in light mode');
  assert.match(cssNoComments, /\[data-composer-card\]\s*\{[^}]*border-radius:\s*18px;/, 'composer card must use 18px Antigravity corner radius');
  const dockRules = cssNoComments.split('}').filter(rule => rule.includes('[data-composer-dock]'));
  assert.equal(dockRules.length, 2, 'limit the status spacing adjustment to the bar and its direct dock');
  for (const rule of dockRules) {
    assert.ok(rule.includes(":root[data-ag-theme='1'][data-ag-composer='1']"));
    assert.ok(rule.includes("[data-conversation-content][data-conversation-variant='main'][data-content-phase='active']"));
    assert.ok(rule.includes("[data-slot='conversation.composer.bar'][data-plugin='@deepseek-ai/dsh-client-ui-conversation']"));
    assert.ok(rule.includes(":not([data-conversation-variant='embedded'] *)"));
    assert.ok(rule.includes(':has(> [data-composer-card] + [data-composer-dock])'));
    assert.doesNotMatch(rule, /(?:transform|height|position|gap|padding-inline):/);
  }
  assert.match(dockRules[0], /\{\s*padding-bottom: 2px;\s*$/);
  assert.match(dockRules[1], /> \[data-composer-dock\]\s*\{\s*margin-top: 3px;\s*$/);
  // The host supplies 4px of top padding; the outermost stroke, not just the halo, covers 5px.
  const topGap = Number(dockRules[1].match(/margin-top: (\d+)px/)[1]) + 4;
  const bottomGap = Number(dockRules[0].match(/padding-bottom: (\d+)px/)[1]);
  const shadows = [...cssNoComments.matchAll(/--ag-composer-shadow(?:-focus)?:([^;]+);/g)];
  assert.equal(shadows.length, 4, 'light and dark cards, at rest and focused');
  const rings = shadows.map(([, shadow]) =>
    Math.max(...Array.from(shadow.matchAll(/0 0 0 (\d+)px/g), match => Number(match[1]))));
  for (const ring of rings) {
    assert.equal(topGap - ring, bottomGap, 'the visible gaps around the dock must match');
  }
  for (const [, shadow] of shadows) {
    assert.match(shadow, /0 0 0 5px #[0-9a-f]{6}\b/i,
      'outer 5px composer hairline must be opaque so scrolled transcript text never leaks under the snow rim');
  }
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.attachments'\] > \[class\*='_rail'\]\s*\{[^}]*border-bottom:\s*1px solid var\(--ag-hairline\);/, 'composer attachment strip must include bottom hairline divider');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.attachments'\] \[class\*='_thumbnail'\]\s*\{[^}]*width:\s*36px;[^}]*height:\s*36px;/, 'composer attachment thumbnails must use compact 36px footprint');
  assert.match(cssNoComments, /\[data-ag-sidebar-tight='1'\][^\n]*:not\(\[data-sidebar-drawer\]\):not\(\[data-sidebar-collapsed\]\)/, '250..263px tight sidebar CSS must exclude drawer and collapsed frames');
  assert.match(cssNoComments, /\[class\*='_sidebarCol'\] > \[data-slot='sidebar'\] > \[class\*='_root'\]:not\(\[class\*='_collapsed'\]\)/, 'expanded sidebar rules must target direct SidebarRoot only so Menu._root never leaks into collapsed rail');
  assert.match(cssNoComments, /\[data-ag-composer='1'\] \[data-document-portal\]\[data-plugin='@deepseek-ai\/dsh-client-ui-model-selection'\] > \[data-model-menu\]\s*\{[^}]*position-area:\s*top span-right;[^}]*justify-self:\s*safe start;/,
    'left-placed model menus must mirror DSH 0.4 position-area to top span-right instead of mixing anchor() insets');
  assert.doesNotMatch(cssNoComments, /\banchor\(/,
    'do not mix anchor() insets into DSH 0.4 position-area popups');
  assert.match(cssNoComments, /\[data-model-menu\]\[class\*='_settingsMenu'\]\[role='menu'\]\s*\{[^}]*width:\s*fit-content;[^}]*min-width:\s*min\(300px, calc\(100vw - 24px\)\);[^}]*max-width:\s*min\(420px, calc\(100vw - 24px\), calc\(100% - 12px\)\);/, 'root model menu must fit host/plugin labels between 300px and the native 420px cap inside position-area');
  assert.match(cssText, /\[data-chat-flow\] \[class\*='_bubble'\]:not\(\[class\*='_bubbleWidth'\]\):not\(\[role='tooltip'\]\)/, 'user bubble rule must exclude bubbleWidth wrapper AND inline Tooltip._bubble');
  assert.match(cssText, /\[data-row-key\]:not\(\[data-row-key='empty'\]\)/, 'sidebar row height must exclude emptyState');
  assert.match(cssText, /\[data-chat-flow\] \.md-code-block/, 'code block styling must target .md-code-block');
  assert.match(cssText, /\[data-turn-process\]/, 'turn process hairline must target [data-turn-process]');
  assert.match(cssText, /:not\(\[data-dockkit-tab-quiet\]\)/, 'quiet single dockkit tab must not be boxed');
  assert.match(cssNoComments, /\[data-dockkit-tab\]\[aria-selected='true'\]:not\(\[data-dockkit-tab-quiet\]\)\s*\{[^}]*box-shadow:\s*inset 0 0 0 1px var\(--dsw-alias-border-l2\);/,
    'active dockkit tab must use an inset 1px hairline so .stripTabs overflow clipping never leaves corner crescents');
  assert.match(cssNoComments, /\[data-dockkit-tab\]:not\(\[data-dockkit-tab-quiet\]\):has\(\[data-dockkit-tab-close\]\)\s*\{[^}]*min-width:\s*36px;[^}]*max-width:\s*170px;[^}]*padding-inline-end:\s*28px;/,
    'closable dockkit tabs must reserve close-button room while keeping compact min-width and capped max-width');
  assert.match(cssNoComments, /\[data-dockkit-tab-title\] span\[style\*='padding-right: 30px'\][\s\S]*?padding-right:\s*0 !important;/,
    'closable dockkit tabs must absorb duplicate 30px inline title padding from preset custom tabs');
  assert.match(cssNoComments, /\[data-dockkit-strip\] \[data-dockkit-tab\] \[data-dockkit-tab-title\][\s\S]*?mask-image:\s*none;/,
    'non-overflowing dockkit tab titles must clear the unconditional edge fade');
  assert.match(cssNoComments, /\[data-dockkit-tab-title\]\[data-ag-tab-overflow='1'\][\s\S]*?mask-image:\s*linear-gradient\(to right, black calc\(100% - 16px\), transparent\);/,
    'overflowing dockkit tab titles must fade cleanly over their trailing 16px');
  assert.match(cssText, /\[data-menu-backing\]/, 'macOS menu backing must share 14px radius');
  assert.match(cssText, /\.ag-theme-switch:focus-visible/, 'Settings switch must define visible keyboard focus outline');
  assert.match(cssText, /button\[data-index\]\[class\*='_mark'\]:focus-visible::before/, 'dot rail must preserve keyboard focus accent');

  assert.equal(attrs.get('data-ag-theme'), '1');
  assert.equal(attrs.get('data-ag-clean-brand'), '1');
  assert.equal(attrs.get('data-ag-framed'), '1');
  assert.equal(attrs.get('data-ag-top-header'), '1');
  assert.equal(attrs.get('data-ag-hide-win-menu'), '1');
  assert.equal(attrs.get('data-ag-compact-sidebar'), '1');
  assert.equal(attrs.get('data-ag-composer'), '1');
  assert.equal(attrs.get('data-ag-model-icons'), '1');
  assert.equal(attrs.get('data-ag-icons'), '1');
  assert.equal(attrs.get('data-ag-fonts'), '1');
  assert.equal(attrs.get('data-ag-markdown'), '1');
  assert.equal(attrs.get('data-ag-dot-rail'), '1');
  assert.equal(attrs.get('data-ag-mono-send'), '1');

  // Icon sprite symbols should be swapped to Antigravity glyphs
  for (const sym of spriteSymbols) {
    assert.equal(sym.getAttribute('data-ag-symbol'), '1', `expected ${sym.id} to be replaced`);
  }

  assert.equal(activeSlotRegs.get('conversation.hero.brand.mark:single')?.options.priority, -10);
  assert.equal(activeSlotRegs.get('conversation.hero.frame:pixel-whale')?.options.priority, -10);
  assert.equal(activeSlotRegs.get('sidebar.brand.mark:single')?.options.priority, -10);
  assert.equal(activeSlotRegs.get('sidebar.brand.name:single')?.options.priority, -10);
  assert.equal(activeSlotRegs.has('conversation.input.overlay:antigravity-model-artwork'), true);
  const modelIconEntry = activeSlotRegs.get('conversation.input.overlay:antigravity-model-artwork');
  assert.ok(modelIconEntry, 'model icons must use an additive overlay rather than the competing label slot');

  const ModelIconStyles = modelIconEntry.component;
  const lightIcons = ModelIconStyles({
    useModelDirectory: selector => selector(modelDirectoryState),
    useTheme: selector => selector({ active: { colorScheme: 'light' } }),
  });
  const darkIcons = ModelIconStyles({
    useModelDirectory: selector => selector(modelDirectoryState),
    useTheme: selector => selector({ active: { colorScheme: 'dark' } }),
  });
  assert.equal(lightIcons.type, 'style');
  const iconCss = lightIcons.children[0];
  assert.match(iconCss, /data-provider-id="openrouter"\]\[data-model-id="deepseek-v4\.1-flash"/);
  assert.match(iconCss, /data-model-id="gemini-2\.5-pro"/);
  assert.doesNotMatch(iconCss, /my-custom-7b/, 'unknown brands should keep an undecorated label');
  assert.match(iconCss, /data-ag-model-icons='1'/);
  assert.match(iconCss, /--ag-model-icon-deepseek: url\("data:image\/svg\+xml,/);
  assert.match(iconCss, /color%3D%22%23?18181b/);
  assert.match(darkIcons.children[0], /color%3D%22%23?f2f2f5/);
  assert.doesNotMatch(iconCss, /ag-model-label|ag-model-brand-icon/, 'the decoration must not replace the winning label output');
  assert.equal(lightIcons.props['data-ag-model-artwork'], '');
  assert.doesNotMatch(iconCss, /display:\s*inline-block|vertical-align:\s*middle/, 'vendor artwork must not change the label baseline or box formatting');
  assert.match(iconCss, /button\[aria-haspopup='menu'\]:not\(\[data-model-compact\] \*\):has\(> \[class\*='_triggerLabel'\] > :is\(\[data-provider-id="openrouter"\]\[data-model-id="deepseek-v4\.1-flash"\]\)\)::before/);
  assert.match(iconCss, /flex:\s*0 0 15px;[\s\S]*?inline-size:\s*15px;[\s\S]*?block-size:\s*15px;/);
  assert.match(iconCss, /margin-block-start:\s*5\.5px;[\s\S]*?margin-inline-end:\s*1px;/);
  assert.match(iconCss, /background-image:\s*var\(--ag-model-icon-deepseek\);/);
  assert.match(iconCss, /padding-block-start:\s*1px;/, 'the icon and native label metrics must shift together inside the button');
  assert.match(iconCss, /button\[role='menuitem'\][\s\S]*?> \[class\*='_cellValue'\] \{[\s\S]*?padding-inline-end:\s*21px;[\s\S]*?background-position:\s*right calc\(50% - 0\.5px\);/);
  assert.match(iconCss, /button\[role='menuitemradio'\][\s\S]*?> \[class\*='_optionCopy'\] > \[class\*='_modelName'\] \{[\s\S]*?padding-inline-start:\s*21px;[\s\S]*?background-position:\s*left calc\(50% - 0\.5px\);/);

  // CleanHeroFrame HOC MUST preserve children
  const CleanHeroFrame = activeSlotRegs.get('conversation.hero.frame:pixel-whale').component;
  const sentinelChild = { tag: 'conversation-scroll-body' };
  assert.equal(CleanHeroFrame({ children: sentinelChild }), sentinelChild);

  // HeroBrandMark produces unique gradient IDs across multiple instances
  const HeroBrandMark = activeSlotRegs.get('conversation.hero.brand.mark:single').component;
  const lightMark = HeroBrandMark({ useTheme: (sel) => sel({ active: { colorScheme: 'light' } }) });
  const darkMark = HeroBrandMark({ useTheme: (sel) => sel({ active: { colorScheme: 'dark' } }) });
  assert.equal(lightMark.type, 'svg');
  assert.equal(darkMark.type, 'svg');
  assert.notEqual(lightMark.children[0].children[0].props.id, darkMark.children[0].children[0].props.id);

  // Settings row toggles cleanBrand, modelBrandIcons, and antigravityIcons cleanly and resets
  const SettingsRow = activeSlotRegs.get('settings.general.item:antigravity-theme-options').component;
  assert.equal(activeSlotRegs.get('plugins.bundle.config:dsh-antigravity-theme').component, SettingsRow);
  const tree = SettingsRow({ t: (k) => dicts.zh[k] ?? k });
  const listNode = tree.children[1];
  assert.equal(listNode.children[0].length, 12);
  /** Return the controls from the shared motion section in display order. */
  function motionSwitches(settings) {
    const section = settings.children.findLast(child => child.props.className === 'ag-theme-settings-list');
    return section.children.flat().map(row => row.children.find(child => child.props.role === 'switch')?.props);
  }
  const motionKeys = ['motionEnabledTitle', 'messageMotionTitle', 'smoothCaretTitle', 'holidaySnowTitle'];
  const motionLabels = {
    zh: ['会话动效', '启用会话动效', '本地消息轻盈入场（实验性）', '输入框平滑光标', '输入框节日飘雪'],
    en: ['Conversation motion', 'Enable conversation motion', 'Local message arrival (Experimental)', 'Smooth composer caret', 'Festive composer snow'],
  };
  for (const [lang, [heading, ...labels]] of Object.entries(motionLabels)) {
    const dict = dicts[lang];
    const settings = SettingsRow({ t: key => dict[key] });
    assert.equal(settings.children.find(child => child.type === 'h3').children[0], heading);
    assert.doesNotMatch(dict.motionDesc, /实验性|experimental|both effects/i, 'the group description applies to all effects');
    assert.ok(dict.holidaySnowDesc.length > 0);
    const switches = motionSwitches(settings);
    assert.equal(switches.length, motionKeys.length);
    for (const [index, key] of motionKeys.entries()) {
      assert.equal(dict[key], labels[index]);
      assert.equal(switches[index]?.['aria-label'], dict[key]);
    }
    assert.deepEqual(Array.from(switches, item => item['aria-checked']), [true, true, true, true]);
    assert.deepEqual(Object.keys(dict).filter(key => /scroll/i.test(key)), []);
  }
  const snowSlot = 'conversation.input.overlay:antigravity-holidaySnow';
  /** Verify the actual overlays, not just the switch labels. */
  function assertMotionSlots(message, caret, snow) {
    assert.equal(activeSlotRegs.has('conversation.input.overlay:antigravity-messageMotion'), message);
    assert.equal(activeSlotRegs.has('conversation.input.overlay:antigravity-smoothCaret'), caret);
    assert.equal(activeSlotRegs.has(snowSlot), snow);
  }
  const [masterSwitch, , caretSwitch, snowSwitch] = motionSwitches(tree);
  assertMotionSlots(true, true, true);
  assertSnowOverlay(activeSlotRegs.get(snowSlot).component(), cssText, rings);
  snowSwitch.onClick();
  assertMotionSlots(true, true, false);
  assert.equal(JSON.parse(storage.get('dsh-antigravity-theme:prefs:v1')).holidaySnow, false);
  const currentSwitches = () => motionSwitches(SettingsRow({ t: key => dicts.zh[key] }));
  assert.equal(currentSwitches()[3]['aria-checked'], false);
  currentSwitches()[3].onClick();
  assertMotionSlots(true, true, true);
  const messageEntry = activeSlotRegs.get('conversation.input.overlay:antigravity-messageMotion');
  assert.equal(messageEntry.options.name, 'conversation.input.overlay');
  assert.equal(messageEntry.component({ sessionId: 'missing-chat-hook' }), null);
  for (const reduced of [true, false]) {
    reducedMotion.matches = reduced;
    for (const notify of mediaListeners) notify();
    assertMotionSlots(!reduced, !reduced, !reduced);
  }
  for (const state of ['hidden', 'visible']) {
    fakeDocument.visibilityState = state;
    documentListeners.get('visibilitychange')();
    assertMotionSlots(state === 'visible', state === 'visible', state === 'visible');
  }
  caretSwitch.onClick();
  assertMotionSlots(true, false, true);
  currentSwitches()[2].onClick();
  assertMotionSlots(true, true, true);
  masterSwitch.onClick();
  assertMotionSlots(false, false, false);
  assert.deepEqual(Array.from(currentSwitches(), item => item.disabled), [false, true, true, true]);
  currentSwitches()[0].onClick();
  assertMotionSlots(true, true, true);
  currentSwitches()[2].onClick();
  assertMotionSlots(true, false, true);
  currentSwitches()[3].onClick();
  assertMotionSlots(true, false, false);
  const cleanBrandSwitch = listNode.children[0][0].children[1];
  const modelIconsSwitch = listNode.children[0][6].children[1];
  const iconsSwitch = listNode.children[0][7].children[1];
  assert.equal(cleanBrandSwitch.props.role, 'switch');
  assert.equal(cleanBrandSwitch.props['aria-checked'], true);

  cleanBrandSwitch.props.onClick();
  assert.equal(attrs.get('data-ag-clean-brand'), '0');
  assert.equal(activeSlotRegs.has('conversation.hero.frame:pixel-whale'), false);
  assert.equal(activeSlotRegs.has('sidebar.brand.mark:single'), false);

  modelIconsSwitch.props.onClick();
  assert.equal(attrs.get('data-ag-model-icons'), '0');
  assert.equal(activeSlotRegs.has('conversation.input.overlay:antigravity-model-artwork'), false);

  iconsSwitch.props.onClick();
  assert.equal(attrs.get('data-ag-icons'), '0');
  for (const sym of spriteSymbols) {
    assert.equal(sym.getAttribute('data-orig'), 'yes', `expected ${sym.id} to restore verbatim when icons toggled off`);
  }

  const resetBtn = tree.children[0].children[1];
  resetBtn.props.onClick();
  assertMotionSlots(true, true, true);
  assert.equal(attrs.get('data-ag-clean-brand'), '1');
  assert.equal(attrs.get('data-ag-model-icons'), '1');
  assert.equal(attrs.get('data-ag-icons'), '1');
  assert.equal(activeSlotRegs.has('conversation.hero.frame:pixel-whale'), true);
  assert.equal(activeSlotRegs.has('sidebar.brand.mark:single'), true);
  assert.equal(activeSlotRegs.has('conversation.input.overlay:antigravity-model-artwork'), true);
  for (const sym of spriteSymbols) {
    assert.equal(sym.getAttribute('data-ag-symbol'), '1', `expected ${sym.id} to re-apply on reset`);
  }

  // Complete cleanup on plugin unload
  for (const cleanup of effectCleanups.reverse()) cleanup();
  assert.equal(appendedStyles.length, 0, 'stylesheet must be removed on dispose');
  assert.equal(attrs.size, 0, 'documentElement flags must be cleared on dispose');
  assert.equal(mediaListeners.size, 0, 'reduced-motion listeners must be released on dispose');
  assert.equal(documentListeners.size, 0, 'visibility listeners must be released on dispose');
  assert.equal(activeTokens.size, 0, 'token overrides must be removed on dispose');
  assert.equal(activeLocales.size, 0, 'locale dictionary must be removed on dispose');
  assert.equal(activeSlotRegs.has('conversation.hero.frame:pixel-whale'), false);
  assert.equal(activeSlotRegs.has('sidebar.brand.mark:single'), false);
  assert.equal(activeSlotRegs.has('conversation.input.overlay:antigravity-model-artwork'), false);
  assertMotionSlots(false, false, false);
  for (const sym of spriteSymbols) {
    assert.equal(sym.getAttribute('data-orig'), 'yes', `expected ${sym.id} to restore verbatim on dispose`);
  }
});

/** The cap must taper along the outline and meet the snow surface without a corner. */
function assertSnowRim(css, rings) {
  const rim = css.match(/\[data-ag-snow\]::after\s*\{([^}]+)\}/)[1];
  const gap = Number(css.match(/bottom: var\(--ag-snow-bottom, (\d+)px\)/)[1]);
  for (const ring of rings) {
    assert.equal(gap, ring, 'the snow must sit on the outer edge without hiding the top bezel');
  }
  const radius = 18 + gap;
  assert.doesNotMatch(rim, /border-radius:/, 'an ellipse clips the ripples at a sharp angle');
  const masks = Array.from(rim.matchAll(/url\("data:image\/svg\+xml,([^"]+)"\)/g), m => decodeURIComponent(m[1]));
  assert.equal(masks.length, 3, 'keep the ends fixed when resizing the middle');
  const [left, right, middle] = masks;
  assert.equal(right.replace(' transform="translate(36 0) scale(-1 1)"', ''), left);
  assert.match(left, /width="36" height="19"/);
  const [x, y, x1, y1, x2, y2, crest, level] = left.match(/d="M([\d. C]+)H/)[1].split(/[ C]/).map(Number);
  assert.ok(x < x1 && x1 < x2 && x2 < crest && y > y1 && y1 > y2, 'no overhangs or hooks');
  assert.ok(crest - x >= 28, 'avoid the steep, short ends of the clipped cap');
  assert.equal(y2, level, 'the tangent must be horizontal where the crest meets the middle');
  assert.match(rim, /inset: auto 0 -8\.5px;\s*height: 19px/, 'overlap 0.5px into the opaque 5px outer rim to prevent high-DPI anti-aliasing seams');
  assert.ok(left.includes(`H36V11H18A${radius} ${radius} 0 0 0 ${x} ${y}Z`));
  assert.ok(Math.abs(Math.hypot(18 - x, 11 + radius - y) - radius) < .01, 'tips must follow the outer corners');
  assert.match(middle, /preserveAspectRatio="none"/);
  assert.ok(middle.includes(`M0 ${level}q`) && middle.endsWith('V11H0Z"/></svg>'));
  assert.match(rim, /center top \/ calc\(100% - 70px\) 19px no-repeat/, 'overlap each end by 1px');
  assert.match(css, /\[data-ag-snowfall\]\s*\{[^}]*overflow: clip/, 'clip the flakes, not the curved ends');
}

/** Check the actual slot output and the texture displacement at the loop boundary. */
function assertSnowOverlay(snow, themeCss, rings) {
  assert.equal(snow.props['aria-hidden'], 'true');
  assert.equal(snow.props['data-ag-snow'], '');
  const css = snow.children.find(child => child.type === 'style').children[0];
  assertSnowRim(css, rings);
  const field = snow.children.find(child => child.props['data-ag-snowfall'] === '');
  const layers = field.children.flat().filter(child => child.type === 'span');
  assert.equal(layers.length, 3, 'flake density must not require one element per particle');
  assert.match(css, /prefers-reduced-motion: no-preference/);
  assert.match(css, /data-conversation-variant='main'/);
  assert.match(css, /:not\(\[data-conversation-variant='embedded'\] \*\)/);
  assert.match(css, /data-plugin='@deepseek-ai\/dsh-client-ui-conversation'/);
  assert.match(css, /:not\(\[class\*='_cardWorkspaceTrigger'\]\)/);
  assert.match(css, /\[data-slot='conversation\.input\.dock'\]:has\(> \[data-slot-item\] > \*, > \[data-slot-error\]\)/);
  assert.match(css, /\[data-ag-composer='1'\][^\n]*\[data-content-phase='hero'\] \[class\*='_composerHero'\]:has\(> \[class\*='_heroWorkspaceRow'\]\):has\(\[data-ag-snow-hero='1'\]\)/,
    'hero snowfall must only show once seated on the outer grey tray with antigravity composer active');
  assert.match(css, /left: var\(--ag-snow-left, 0px\);\s*right: var\(--ag-snow-right, 0px\);/,
    'hero snow must expand horizontally to align with the outer tray 22px corners');
  assert.doesNotMatch(css, /anchor\(--ag-snow-tray/,
    'do not rely on cross-containing-block CSS anchor() from inside position:relative composer cards');
  assert.match(css, /pointer-events: none/);
  assert.match(css, /overflow: clip/);
  assert.match(themeCss, /body\[data-ds-dark-theme\] \{[^}]*--ag-snowcap:/);
  assert.match(css, /data:image\/webp;base64,UklGR/);
  assert.doesNotMatch(css, /backdrop-filter|box-shadow|\bblur\(|\bposition: fixed/);
  const distance = Number(css.match(/100%\s*\{ transform: translate\(-6px, (\d+)px\)/)?.[1]);
  assert.ok(distance > 0);
  for (const { props: { style } } of layers) {
    const tile = decodeURIComponent(style.maskImage);
    assert.ok(tile.includes(`height="${distance}"`), 'the last frame must match the next tile');
    assert.match(tile, /<circle /);
    assert.ok(parseFloat(style.animationDuration) > 0);
    assert.ok(parseFloat(style.animationDelay) < 0);
  }
}

/** Exercise the shipped request tracking and animation code without rendering a substitute UI. */
function loadMessageMotionHelpers() {
  const source = readText('client.js');
  const constantsStart = source.indexOf('    const MESSAGE_ARRIVAL_DURATION_MS =');
  const constantsEnd = source.indexOf('    const SVG_NS', constantsStart);
  const start = source.indexOf('    function createMessageMotionTracker(');
  const end = source.indexOf('    function MessageArrival(', start);
  assert.ok(constantsStart > 0 && constantsEnd > constantsStart && start > 0 && end > start);
  return vm.runInNewContext(`${source.slice(constantsStart, constantsEnd)}\n${source.slice(start, end)}\n({
    createMessageMotionTracker,
    presentMessageArrival: typeof presentMessageArrival === 'function' && presentMessageArrival,
    isMessageVisible,
    readyForArrival,
  })`);
}

/** Build a submission and append only the kinds used by the Chat projection. */
function messageScenario(waiting, initialInbox, initialPending = [], initialRows = []) {
  const { createMessageMotionTracker, ...helpers } = loadMessageMotionHelpers();
  const pending = (requestId, placement = 'transcript', text = 'test') => ({ requestId, placement, text });
  const nodes = new Map();
  let order = ['history'];
  const add = (key, rpcId, kind = 'user', sourceKind = 'user', messageId = `row-${rpcId}`) => {
    nodes.set(key, { kind, data: { messageId, source: { kind: sourceKind, rpcId } } });
    order = [...order, key];
  };
  for (const row of initialRows) add(...row);
  const tracker = createMessageMotionTracker([pending('baseline'), ...initialPending], order, waiting, initialInbox);
  const update = (items = [], inbox) => Array.from(tracker.update(items, order, nodes, inbox));
  return { ...helpers, tracker, pending, add, update, reorder(keys) { order = keys; } };
}

test('first local echo is eligible immediately and survives a delayed durable row', () => {
  const { pending, add, update } = messageScenario();
  add('old', 'baseline');
  assert.deepEqual(update([pending('baseline')]), []);
  const local = pending('local');
  const [first] = update([local]);
  assert.ok(first, 'the very first local echo needs an entrance before a durable row exists');
  assert.equal(first.echoIndex, 0);
  assert.equal(first.echoCount, 1);
  add('remote', 'unrelated');
  assert.equal(update([local])[0], first);
  add('mine', 'local');
  const [admitted] = update();
  assert.equal(admitted, first);
  assert.equal(admitted.key, 'mine');
});

test('match both arrival orders and transient local receipts without guessing from matching text', () => {
  const { tracker, pending, add, update } = messageScenario();
  add('remote', 'another-client');
  add('early', 'early-id');
  assert.deepEqual(update(), []);
  add('same', 'same-id');
  const targets = update([pending('same-id'), pending('early-id'), pending('echo')]);
  assert.deepEqual(targets.map(item => item.key), ['same', 'early', undefined]);
  assert.equal(targets[2].echoIndex, 0);
  assert.equal(targets[2].echoCount, 1);
  tracker.remember([pending('brief')]);
  add('late', 'brief');
  assert.ok(update().some(item => item.key === 'late'));
});

/** A host queue or pending steering row. Contents may change without changing the request id. */
function inboxRow(rpcId, text = 'same text', kind = 'user') {
  return { id: `row-${rpcId}`, source: { kind, rpcId }, content: [{ type: 'text', text }] };
}

test('queued text waits through edits and queue removal, then enters only on its matching chat row', () => {
  const { pending, tracker, add, update } = messageScenario();
  const items = ['first', 'deleted', 'second'].map(id => pending(id, 'queued'));
  assert.deepEqual(update(items), []);
  const queue = { 'next-turn': [inboxRow('first'), inboxRow('deleted'), inboxRow('second')] };
  assert.deepEqual(update([], queue), []);
  tracker.discardWaiting();
  assert.deepEqual(update([], { 'next-turn': [inboxRow('first', 'edited'), inboxRow('second')] }), []);
  assert.deepEqual(update([], { 'next-turn': [] }), [], 'leaving the queue is not enough');
  add('foreign', 'other-client');
  add('first-row', 'first');
  const [first] = update();
  assert.equal(first?.key, 'first-row');
  tracker.finish(first);
  add('second-row', 'second');
  const [second] = update();
  assert.equal(second?.key, 'second-row');
  tracker.finish(second);
  assert.deepEqual(update(items), [], 'stale receipts cannot replay or revive deleted rows');
});

test('automatic dequeue retains a claimed local request across a remount and the next turn opening', () => {
  const memory = new Map();
  const first = messageScenario(memory);
  const inbox = { 'next-turn': [inboxRow('mine')] };
  assert.deepEqual(first.update([first.pending('mine', 'queued')], inbox), []);
  assert.deepEqual(first.update([], inbox), []);
  assert.deepEqual(first.update([], { 'next-turn': [] }), [], 'a claim alone cannot start the animation');
  first.tracker.clear();
  const next = messageScenario(memory, { 'next-turn': [] });
  next.add('process', undefined, 'turn-process');
  assert.deepEqual(next.update(), []);
  next.add('incoming', 'mine');
  next.reorder(['history', 'incoming', 'process']);
  const [item] = next.update();
  assert.equal(item?.key, 'incoming');
  assert.equal(item.automatic, true);
  next.tracker.finish(item);
  assert.deepEqual(next.update(), []);

  const batch = messageScenario();
  const initial = [batch.pending('mine', 'queued'), batch.pending('other', 'queued')];
  batch.update(initial, { 'next-turn': [inboxRow('mine'), inboxRow('other')] });
  batch.add('auto', 'mine');
  batch.add('unrelated', 'other', 'user', 'user', 'different-id');
  batch.reorder(['auto', 'unrelated']);
  assert.deepEqual(batch.update().map(entry => entry.key), ['auto'], 'accept only exact claimed identities on window replacement');
});

test('automatic arrival waits for the previous turn to fold and for enough space above the composer', () => {
  const { pending, update, add, isMessageVisible, readyForArrival } = messageScenario();
  update([pending('q', 'queued')]);
  add('row', 'q');
  const [entry] = update();
  const viewport = { top: 50, bottom: 780 };
  const box = top => ({ top, bottom: top + 42, width: 120, height: 42 });
  for (const top of [651, 649, 626, 617]) {
    assert.equal(isMessageVisible(box(top), viewport, 650, entry.automatic), false, `premature start at ${top}`);
  }
  assert.equal(isMessageVisible(box(649), viewport, 650, false), true, 'manual steering keeps its original trigger');
  assert.equal(isMessageVisible({ top: -100, bottom: 690, width: 120, height: 790 }, viewport, 650, true), true);
  assert.equal(readyForArrival(entry, box(591), viewport, 650, true, true), false, 'host fold is still active');
  assert.equal(readyForArrival(entry, box(591), viewport, 650, false, false), false, 'wait for the host layout frame');
  assert.equal(readyForArrival(entry, box(566), viewport, 650, false, true), false, 'layout still moving');
  assert.equal(readyForArrival(entry, box(566), viewport, 650, false, true), true);
  assert.equal(readyForArrival({ automatic: false }, box(566), viewport, 650, true, false), true, 'direct and steering paths do not wait');
});

test('queue steering starts on the first host bubble and transfers its clock exactly once', () => {
  const { pending, tracker, add, update, presentMessageArrival } = messageScenario();
  tracker.remember([pending('steered', 'queued')]);
  const host = { 'next-step': [inboxRow('steered')] };
  const [entry] = update([], host);
  assert.equal(entry?.echoGroup, 'steering');
  assert.equal(entry.automatic, false, 'manual steering must not use the auto-dequeue hold');
  assert.equal(entry.echoIndex, 0);
  assert.equal(entry.echoCount, 1);
  const finish = () => tracker.finish(entry);
  const echo = { animate: () => ({ effect: { target: echo }, currentTime: 110, cancel() {} }) };
  assert.equal(presentMessageArrival(entry, echo, true, finish), true);
  assert.deepEqual(update(), [], 'a claim may temporarily remove the pending row');
  add('steered-row', 'steered', 'steering');
  const [durable] = update([], host);
  assert.equal(durable, entry);
  assert.equal(durable.key, 'steered-row');
  const target = { animate: () => assert.fail('a handoff must not replay') };
  presentMessageArrival(durable, target, true, finish);
  assert.equal(durable.animation.effect.target, target);
  assert.equal(durable.animation.currentTime, 110);
  durable.animation.onfinish();
  assert.deepEqual(update([], host), [], 'late inbox projection must not replay');
});

test('batch steering uses host row order and keeps unrelated steering and attachments in their own seats', () => {
  const { pending, tracker, update, add } = messageScenario();
  const local = pending('local-steer', 'steering');
  const batch = [pending('a', 'queued'), pending('b', 'queued'), pending('file', 'queued', '')];
  assert.deepEqual(update(batch), []);
  const inbox = { 'next-step': [inboxRow('notice', '', 'agent'), inboxRow('foreign'), inboxRow('local-steer'),
    inboxRow('b'), inboxRow('file', ''), inboxRow('a')] };
  const targets = update([local], inbox);
  assert.deepEqual(targets.map(item => [item.requestId, item.echoGroup, item.echoIndex, item.echoCount]),
    [['a', 'steering', 3, 4], ['b', 'steering', 1, 4]]);
  targets.forEach(tracker.finish);
  add('first', 'b', 'steering');
  add('second', 'a', 'steering');
  assert.deepEqual(update(), [], 'no repeat after the pending bubbles have already finished');
});

test('a queued request can arrive directly as a steering node before its local receipt', () => {
  const { pending, add, update } = messageScenario();
  add('promoted', 'q', 'steering');
  assert.deepEqual(update(), []);
  const [promoted] = update([pending('q', 'queued')]);
  assert.equal(promoted?.key, 'promoted');
  assert.equal(promoted.automatic, false);
});

test('preserve only known local queue ids still waiting when returning to this session', () => {
  const saved = new Map();
  const first = messageScenario(saved);
  const queued = [first.pending('kept', 'queued'), first.pending('gone', 'queued')];
  first.update(queued);
  first.tracker.clear();
  const inbox = { 'next-turn': [inboxRow('kept'), inboxRow('foreign')] };
  const next = messageScenario(saved, inbox);
  assert.deepEqual(next.update([], inbox), []);
  for (const id of ['gone', 'kept', 'foreign']) next.add(`${id}-row`, id);
  assert.deepEqual(next.update().map(item => item.key), ['kept-row']);

  // A request delivered while away is already history when the conversation opens.
  const delivered = new Map([['mine', inboxRow('mine').id]]);
  const reopened = messageScenario(delivered, { 'next-turn': [] }, [], [['visible', 'mine']]);
  assert.deepEqual(reopened.update(), []);
  reopened.reorder(['history']);
  assert.deepEqual(reopened.update(), []);
  reopened.reorder(['history', 'visible']);
  assert.deepEqual(reopened.update(), [], 'loading the same history again must not replay the bubble');
  assert.equal(delivered.has('mine'), false);

  // A local receipt can still be the only proof of a queued item when the composer remounts.
  const pending = [first.pending('just-sent', 'queued')];
  const early = messageScenario(new Map(), undefined, pending);
  assert.deepEqual(early.update(pending), []);
  early.add('first-visible', 'just-sent');
  assert.deepEqual(early.update().map(item => item.key), ['first-visible']);
  const visible = { 'next-step': [inboxRow('just-sent')] };
  const inChat = messageScenario(new Map(), visible, pending);
  assert.deepEqual(inChat.update(pending, visible), [], 'an existing steering bubble is not a new arrival');
  inChat.add('already-displayed', 'just-sent', 'steering');
  assert.deepEqual(inChat.update(), []);
});

test('protect a live queue identity under cache pressure while other arrivals are cancelled', () => {
  for (const claimGap of [false, true]) {
    const { pending, tracker, add, update } = messageScenario();
    const inbox = { 'next-turn': [inboxRow('waiting')] };
    update([pending('waiting', 'queued')], inbox);
    update(Array.from({ length: 300 }, (_, i) => pending(`other-${i}`, 'steering')), inbox);
    tracker.discardWaiting();
    if (claimGap) assert.deepEqual(update([], { 'next-turn': [] }), []);
    add('arrived', 'waiting');
    assert.equal(update()[0]?.key, 'arrived', `claim gap: ${claimGap}`);
  }

  // Deleted requests look like claims until the corresponding chat row arrives.
  const saved = new Map();
  const batch = messageScenario(saved);
  const ids = Array.from({ length: 300 }, (_, i) => `deleted-${i}`);
  batch.update(ids.map(id => batch.pending(id, 'queued')), { 'next-turn': ids.map(id => inboxRow(id)) });
  batch.update([], { 'next-turn': [] });
  assert.ok(saved.size <= 256, 'removed queue entries must remain bounded');
});

test('exclude history, standalone steering, attachments, foreign sources and replayed local requests', () => {
  const { tracker, pending, add, update, reorder } = messageScenario();
  const items = [pending('steer', 'steering'), pending('file', 'transcript', '')];
  assert.deepEqual(update(items), []);
  add('steer-row', 'steer', 'steering');
  add('file-row', 'file');
  add('other-row', 'other', 'user', 'agent');
  assert.deepEqual(update(), []);
  const [arrival] = update([pending('one')]);
  tracker.finish(arrival);
  add('one-row', 'one');
  assert.deepEqual(update([pending('one')]), []);
  const [reset] = update([pending('replacement')]);
  let cancelled = false;
  reset.animation = { cancel() { cancelled = true; } };
  reorder(['different-history']);
  add('replacement-row', 'replacement');
  assert.deepEqual(update([pending('replacement')]), []);
  assert.equal(cancelled, true);
  assert.deepEqual(update(), []);
});

test('a user message can precede an existing process row while older history loads', () => {
  const { pending, add, update, reorder } = messageScenario();
  add('process', undefined, 'turn-process');
  const [echo] = update([pending('input')]);
  const animation = { cancel() { assert.fail('the same turn is still mounted'); } };
  echo.animation = animation;
  add('user-row', 'input');
  add('old-row', 'remote');
  reorder(['old-row', 'history', 'user-row', 'process']);
  const targets = update();
  assert.equal(targets.length, 1);
  assert.equal(targets[0], echo);
  assert.equal(targets[0].key, 'user-row');
  assert.equal(targets[0].animation, animation);
});

test('echo positions include attachment-only rows and exclude admitted, queued and steering requests', () => {
  const { pending, update, add } = messageScenario();
  const active = Array.from({ length: 300 }, (_, index) => pending(`request-${index}`));
  const items = [pending('attachment', 'transcript', ''), pending('busy', 'queued'), pending('steer', 'steering'), ...active];
  const targets = update(items);
  assert.equal(targets.length, 300);
  assert.equal(targets[0].echoIndex, 1);
  assert.equal(targets.at(-1).echoCount, 301);
  add('confirmed', 'request-0');
  const moved = update(items);
  assert.equal(moved[0], targets[0]);
  assert.equal(moved[0].key, 'confirmed');
  assert.equal(moved[1].echoIndex, 1);
  assert.equal(moved[1].echoCount, 300);
});

test('the first visible bubble starts once and the same animation follows a replaced element', () => {
  const { pending, update, add, tracker, presentMessageArrival, isMessageVisible } = messageScenario();
  const [entry] = update([pending('local')]);
  const viewport = { top: 50, bottom: 750 };
  const box = { width: 40, height: 42, top: 670, bottom: 712 };
  assert.equal(isMessageVisible(box, viewport, 650), false, 'composer covers the new row');
  assert.equal(isMessageVisible({ ...box, top: 10, bottom: 50 }, viewport, 650), false);
  assert.equal(isMessageVisible({ ...box, width: 0 }, viewport, 740), false);
  assert.equal(isMessageVisible(box, viewport, 720), true);
  const calls = [];
  const echo = { animate(frames, options) {
    calls.push({ frames, options });
    return { effect: { target: echo }, currentTime: 0, cancel() {} };
  } };
  const finish = () => tracker.finish(entry);
  assert.equal(presentMessageArrival(entry, null, false, finish), false);
  assert.equal(presentMessageArrival(entry, echo, false, finish), false);
  assert.equal(calls.length, 0);
  assert.equal(presentMessageArrival(entry, echo, true, finish), true);
  const { frames, options } = calls[0];
  assert.equal(options.duration, 320);
  assert.match(frames[0].transform, /translateY\(24px\) scale\(0\.985\)/);
  assert.equal(frames[0].opacity, 0.15);
  assert.equal(frames.at(-1).opacity, 1);
  const running = entry.animation;
  running.currentTime = 87;
  add('final', 'local');
  const [handoff] = update();
  const durable = { animate() { assert.fail('handoff must never restart an existing animation'); } };
  assert.equal(presentMessageArrival(handoff, durable, true, finish), true);
  assert.equal(running.effect.target, durable);
  assert.equal(running.currentTime, 87);
  assert.equal(calls.length, 1);
  running.onfinish();
  assert.deepEqual(update(), []);
});

test('arrival targets only the main conversation and leaves scrolling, content and selection to DSH', () => {
  const source = readText('client.js');
  const arrival = source.slice(source.indexOf('    function createMessageMotionTracker('), source.indexOf('    function createSettingsRow('));
  assert.match(arrival, /data-conversation-variant'\) !== 'main'/);
  assert.match(arrival, /data-conversation-session'\) !== sessionId/);
  assert.match(arrival, /\[data-submission-echo\]:not\(\[data-pending-steering\]\)/);
  assert.match(arrival, /\[data-pending-steering\]:not\(\[data-submission-echo\]\)/);
  assert.match(arrival, /useProjection\('inbox'\)/);
  assert.doesNotMatch(arrival, /updateQueue\(|\.steer\(|\.prompt\(|conversation\.input\.dock/);
  assert.match(arrival, /data-chat-node-key/);
  assert.match(arrival, /attributeFilter: \['data-input-fold'/, 'wake a waiting row when the native fold settles');
  assert.match(arrival, /readyForArrival\(entry, bubble\.getBoundingClientRect\(\), viewport, composerTop, folding, atFrame\)/);
  assert.match(arrival, /data-message-bubble/);
  assert.match(arrival, /cancelAnimationFrame/);
  assert.match(arrival, /\.disconnect\(\)/);
  assert.doesNotMatch(arrival, /scrollTop\s*=|\.scrollTo\(|\.scrollIntoView\(|\.setAttribute\(|\.style\.|\.textContent|\.innerHTML|cloneNode\(|getAnimations\(/);
});

/** Load coordinate and movement math without constructing DOM or a preview surface. */
function loadCaretMotionHelpers() {
  const source = readText('client.js');
  const start = source.indexOf('    function mapCaretGeometry(');
  const end = source.indexOf('    /** Styles owned by the additive overlay', start);
  assert.ok(start > 0 && end > start);
  return vm.runInNewContext(`${source.slice(start, end)}\n({ mapCaretGeometry, positionCaret, createCaretFrameQueue, createFocusCaretRange, readCaretRangeRect, CARET_MOTION_MS, isEmptyComposer })`);
}

test('caret range follows Selection.focus for collapsed and active non-collapsed selections', () => {
  const { createFocusCaretRange } = loadCaretMotionHelpers();
  const editorNode = {};
  const focusNode = { nodeType: 3, parentElement: editorNode };
  const editor = { contains: node => node === focusNode || node === editorNode };
  const selection = Object.freeze({ rangeCount: 1, isCollapsed: false, focusNode, focusOffset: 2 });
  const created = {
    setStart(node, offset) { this.startNode = node; this.startOffset = offset; },
    collapse(value) { this.collapsed = value; },
  };
  const doc = { createRange: () => created };
  const range = createFocusCaretRange(selection, editor, doc);
  assert.equal(range.startNode, focusNode);
  assert.equal(range.startOffset, 2);
  assert.equal(range.collapsed, true);
  assert.equal(selection.isCollapsed, false);
  assert.equal(createFocusCaretRange({ ...selection, focusNode: {} }, editor, doc), null);
});

test('only a genuinely empty composer uses the native caret while keeping the first slide anchored', () => {
  const { isEmptyComposer } = loadCaretMotionHelpers();
  const br = { nodeType: 1, tagName: 'BR' };
  const paragraph = (...childNodes) => ({ nodeType: 1, tagName: 'P', childNodes });
  const editor = (...childNodes) => ({ childNodes });
  for (const blank of [editor(), editor(br), editor(paragraph()), editor(paragraph(br)),
    editor(paragraph({ nodeType: 3, data: '' }))]) {
    assert.equal(isEmptyComposer(blank), true);
  }
  for (const populated of [editor(paragraph(br), paragraph(br)), editor(paragraph(br, br)),
    editor(paragraph({ nodeType: 3, data: ' ' })), editor(paragraph({ nodeType: 3, data: '中' })),
    editor(paragraph({ nodeType: 1, tagName: 'SPAN' }))]) {
    assert.equal(isEmptyComposer(populated), false);
  }
  const source = readText('client.js');
  const paint = source.slice(source.indexOf('    function paint(duration, restart)'), source.indexOf('    function attachFocused()'));
  assert.match(paint, /isEmptyComposer\(editor\)/);
  assert.match(paint, /positionCaret\(caret\.style, geometry, previous, native \? 0 : duration\)[\s\S]*if \(native\) \{[\s\S]*clearVisual\(geometry\)\s+return[\s\S]*layer\.setAttribute\('data-active'/);
  assert.match(source, /function clearVisual\(anchor = null\)[\s\S]*?removeAttribute\('data-active'\)[\s\S]*?previous = anchor\s+stopBlink\(\)/);
});

test('caret range geometry handles empty paragraphs and explicit line breaks', () => {
  const { readCaretRangeRect } = loadCaretMotionHelpers();
  const editor = { contains: node => node === paragraph };
  const br = { nodeType: 1, tagName: 'BR', getBoundingClientRect: () => ({ left: 0, right: 0, top: 0, bottom: 0, height: 0 }) };
  const paragraph = {
    nodeType: 1, tagName: 'P', childNodes: [br], parentElement: editor,
    getBoundingClientRect: () => ({ left: 12, right: 300, top: 20, bottom: 68, height: 48 }),
  };
  const view = { getComputedStyle: () => ({ lineHeight: '24px', fontSize: '14px', direction: 'ltr' }) };
  const emptyRange = { getClientRects: () => [], getBoundingClientRect: () => ({ left: 0, right: 0, top: 0, bottom: 0, height: 0 }) };
  const beforeBreak = readCaretRangeRect(emptyRange, { focusNode: paragraph, focusOffset: 0 }, editor, view, false);
  const afterBreak = readCaretRangeRect(emptyRange, { focusNode: paragraph, focusOffset: 1 }, editor, view, false);
  assert.deepEqual({ ...beforeBreak }, { left: 12, right: 12, top: 23, bottom: 40, height: 17 });
  assert.deepEqual({ ...afterBreak }, { left: 12, right: 12, top: 47, bottom: 64, height: 17 });
  assert.equal(afterBreak.top - beforeBreak.top, 24, 'line spacing stays independent of caret height');
  // Two visual rows of text, two hard breaks, and the final Lexical placeholder.
  const middle = { left: 18, right: 18, top: 72.5, bottom: 89.5, height: 17 };
  const last = { ...middle, top: 96.5, bottom: 113.5 };
  const inner = { ...br, getClientRects: () => [middle] };
  const managed = { ...br, getClientRects: () => [last], getAttribute: key => key === 'data-lexical-managed-linebreak' ? 'true' : null };
  const wrapped = {
    ...paragraph, childNodes: [{ nodeType: 3, data: 'text' }, br, inner, managed], lastChild: managed,
    getBoundingClientRect: () => ({ left: 12, right: 300, top: 20, bottom: 116, height: 96 }),
  };
  const at = focusOffset => readCaretRangeRect(emptyRange, { focusNode: wrapped, focusOffset }, editor, view, false);
  assert.equal(at(3), last, 'the placeholder occupies the last line after wrapping');
  assert.equal(at(2), middle, 'returning to a blank line measures the break ahead of the caret');
  assert.equal(at(4), last, 'normalizing past a managed break must not invent another line');
  managed.getClientRects = () => [];
  assert.equal(at(3).top, 95, 'an unmeasurable trailing line is anchored to the bottom');
  inner.getClientRects = () => [];
  assert.equal(at(2), null, 'do not guess the position of an unmeasurable interior line');

  const selection = { focusNode: paragraph, focusOffset: 0 };
  const fromScreenshot = { left: 55, right: 55, top: 39, bottom: 63, height: 24 };
  const direct = { getClientRects: () => [fromScreenshot] };
  const blank = readCaretRangeRect(direct, selection, editor, view, false);
  assert.deepEqual({ ...blank }, { left: 55, right: 55, top: 42, bottom: 59, height: 17 });
  const root = { nodeType: 1, childNodes: [paragraph] };
  const atRoot = readCaretRangeRect(direct, { focusNode: root, focusOffset: 0 }, root, view, false);
  assert.deepEqual({ ...atRoot }, { ...blank }, 'the root and its only empty paragraph share the first-letter anchor');
  const actualGlyph = { ...fromScreenshot, top: 42, bottom: 61, height: 19 };
  assert.equal(readCaretRangeRect({ getClientRects: () => [actualGlyph] },
    { focusNode: { nodeType: 3, data: '中' }, focusOffset: 1 }, editor, view, false), actualGlyph);
  const large = { getComputedStyle: () => ({ lineHeight: '26px', fontSize: '16px', direction: 'rtl' }) };
  const largeLine = readCaretRangeRect(emptyRange, selection, editor, large, false);
  assert.deepEqual({ ...largeLine }, { left: 300, right: 300, top: 23, bottom: 42, height: 19 });
  const scaled = readCaretRangeRect(emptyRange, selection, editor, view, false, 2);
  assert.deepEqual({ ...scaled }, { left: 12, right: 12, top: 26, bottom: 60, height: 34 });
  assert.equal(readCaretRangeRect(emptyRange, { focusNode: {}, focusOffset: 0 }, editor, view, false), null);
});

test('caret text-edge fallback follows bidi direction and rejects ambiguous mixed runs', () => {
  const { readCaretRangeRect } = loadCaretMotionHelpers();
  const zeroRect = { left: 0, right: 0, top: 0, bottom: 0, height: 0 };
  const collapsed = { getClientRects: () => [], getBoundingClientRect: () => zeroRect };
  const measure = (text, boxes, focusOffset = 1) => {
    let startOffset = 0;
    const doc = {
      createRange: () => ({
        setStart(_node, offset) { startOffset = offset; },
        setEnd() {},
        getClientRects: () => boxes.has(startOffset) ? [boxes.get(startOffset)] : [],
        getBoundingClientRect: () => zeroRect,
      }),
    };
    const editor = { ownerDocument: doc };
    const paragraph = { nodeType: 1, tagName: 'P', parentElement: editor, childNodes: [], textContent: text };
    const focusNode = { nodeType: 3, data: text, textContent: text, parentElement: paragraph };
    return readCaretRangeRect(collapsed, { focusNode, focusOffset }, editor, {}, false);
  };
  const glyph = (left, right) => ({ left, right, top: 20, bottom: 44, height: 24 });
  const ltr = measure('ab', new Map([[0, glyph(10, 20)], [1, glyph(20, 30)]]));
  const rtl = measure('אב', new Map([[0, glyph(30, 40)], [1, glyph(20, 30)]]));
  const mixed = measure('אa', new Map([[0, glyph(30, 40)], [1, glyph(20, 30)]]));
  const arabicNumberAtEnd = measure('a٠', new Map([[1, glyph(20, 30)]]), 2);
  const arabicNumberAtStart = measure('٠a', new Map([[0, glyph(10, 20)]]), 0);
  assert.equal(ltr.left, 20);
  assert.equal(rtl.left, 30);
  assert.equal(mixed, null);
  assert.equal(arabicNumberAtEnd, null);
  assert.equal(arabicNumberAtStart, null);
});

test('caret geometry maps browser zoom and rejects clipped or ambiguous collapsed rectangles', () => {
  const { mapCaretGeometry, positionCaret } = loadCaretMotionHelpers();
  const clip = { left: 100, top: 50, right: 600, bottom: 300 };
  const layer = { left: 80, top: 40, width: 600, height: 280 };
  const rect = { left: 120, right: 120, top: 60, bottom: 84, height: 24 };
  const normal = mapCaretGeometry(rect, clip, layer, 600, 280);
  assert.equal(normal.x - normal.originX, 40);
  assert.equal(normal.y - normal.originY, 20);
  assert.equal(normal.height, 24);
  const scaled = mapCaretGeometry(rect, clip, layer, 300, 140);
  assert.equal(scaled.x - scaled.originX, 20);
  assert.equal(scaled.y - scaled.originY, 10);
  assert.equal(scaled.height, 12);
  const style = {};
  const initial = positionCaret(style, normal, null, 140);
  assert.equal(style.transitionDuration, '0ms');
  const target = mapCaretGeometry({ ...rect, left: 160, right: 160 }, clip, layer, 600, 280);
  positionCaret(style, target, initial, 140);
  assert.equal(style.transitionDuration, '140ms');
  assert.equal(style.transform, 'translate3d(160px, 60px, 0)');
  const grown = mapCaretGeometry({ ...rect, left: 160, right: 160 }, clip, { ...layer, top: 16, height: 304 }, 600, 304);
  assert.equal(positionCaret(style, grown, target, 140), target, 'moving the layer must not restart a glide');
  assert.equal(style.translate, '-80px -16px');
  assert.equal(style.transform, 'translate3d(160px, 60px, 0)');
  positionCaret(style, scaled, target, 140);
  assert.equal(style.transitionDuration, '0ms', 'do not interpolate across different scales');
  assert.equal(style.translate, '-40px -20px');
  assert.equal(style.transform, 'translate3d(60px, 30px, 0)');
  for (const patch of [
    { left: 99, right: 99 },
    { left: 601, right: 601 },
    { top: 49 },
    { bottom: 301 },
    { right: 130 },
    { height: 0 },
    { left: NaN },
    { bottom: 60 },
  ]) {
    assert.equal(mapCaretGeometry({ ...rect, ...patch }, clip, layer, 600, 280), null);
  }
  assert.equal(mapCaretGeometry(rect, clip, layer, 0, 280), null);
  assert.equal(mapCaretGeometry(rect, { ...clip, bottom: 50 }, layer, 600, 280), null);
  assert.equal(mapCaretGeometry(rect, clip, { ...layer, width: 0 }, 600, 280), null);
});

test('caret smoothly retargets at the demo cadence for typing, selection, IME and line wraps', () => {
  const { createCaretFrameQueue } = loadCaretMotionHelpers();
  const source = readText('client.js');
  const queued = new Map();
  const paints = [];
  let id = 0;
  const clock = {
    requestAnimationFrame(fn) { queued.set(++id, fn); return id; },
    cancelAnimationFrame(key) { queued.delete(key); },
  };
  const frames = createCaretFrameQueue(clock, (...args) => paints.push(args));
  const tick = () => {
    assert.equal(queued.size, 1);
    const [[key, fn]] = queued;
    queued.delete(key);
    fn();
    return paints.at(-1);
  };
  frames.schedule(true);
  assert.deepEqual(tick(), [0, false], 'first placement');
  for (let i = 0; i < 4; ++i) {
    frames.schedule(false, true);
    frames.schedule();
    assert.deepEqual(tick(), [140, true], 'a layout notification cannot shorten the slide');
  }
  frames.scheduleMove();
  assert.deepEqual(tick(), [140, true], 'composition end');
  assert.deepEqual(tick(), [140, false], 'recheck final IME position');
  frames.scheduleMove(false);
  frames.scheduleScroll();
  assert.deepEqual(tick(), [140, false], 'Lexical can wrap and scroll without a native input event');
  frames.scheduleScroll();
  assert.deepEqual(tick(), [140, false], 'an auto-scroll one frame later keeps the glide');
  frames.schedule(false, true);
  frames.scheduleScroll();
  assert.deepEqual(tick(), [0, true], 'manual scrolling still wins over a blink reset');
  frames.cancel();
  assert.equal(queued.size, 0);
  frames.scheduleMove();
  tick();
  frames.cancel();
  assert.equal(queued.size, 0, 'blur cancels the composition settling frame');
  frames.schedule();
  assert.deepEqual(tick(), [140, false], 'new focus cannot inherit stale hints');
  assert.equal(queued.size, 0);
  assert.match(source, /transition-timing-function: cubic-bezier\(\.33, 1, \.68, 1\)/);
  assert.doesNotMatch(source, /typingFast|typingSlow|gap <= 65/);
});

test('caret overlay follows IME and selection focus while preserving native fallback', () => {
  const source = readText('client.js');
  const start = source.indexOf('    const COMPOSER_CARET_CSS');
  const end = source.indexOf('    /** Track new local transcript requests', start);
  assert.ok(start > 0 && end > start);
  const caret = source.slice(start, end);
  assert.match(caret, /prefers-reduced-motion: no-preference/);
  assert.match(caret, /:has\(\[data-ag-caret-layer\]\[data-active\]\)/);
  assert.match(caret, /:not\(\[data-composer-chip-selected\]\)\s*\{/);
  const caretStyles = caret.slice(caret.indexOf('const COMPOSER_CARET_CSS'), caret.indexOf('function installComposerCaret'));
  const measurement = caret.slice(caret.indexOf('function measure'), caret.indexOf('function startBlink'));
  assert.doesNotMatch(caretStyles, /data-composer-composing/);
  assert.doesNotMatch(measurement, /data-composer-composing|\| composing/);
  // A hidden absolute layer can extend the scrollport after blur removes the size observer.
  const setup = caret.slice(caret.indexOf('function installComposerCaret'), caret.indexOf('layer.appendChild(caret)'));
  const detach = caret.slice(caret.indexOf('function detachFocused()'), caret.indexOf('function sync()'));
  assert.doesNotMatch(setup, /card\.offset(?:Width|Height)/, 'do not size an unfocused layer on mount');
  assert.match(measurement, /resizeCaretLayer\(cardWidth, cardHeight\)/, 'restore current dimensions on focus');
  assert.match(detach, /frames\.cancel\(\)[\s\S]*resizeCaretLayer\(0, 0\)/, 'drop stale dimensions when a remove button takes focus');
  assert.match(caret, /createFocusCaretRange\(selection, editor, doc\)/);
  assert.match(caret, /readCaretRangeRect\(range, selection, editor, view, endKeyed, scaleY\)/);
  assert.match(caret, /const range = createFocusCaretRange/);
  assert.match(caret, /'selectionchange', slide/);
  assert.match(caret, /'input', 'paste', 'compositionstart', 'compositionupdate'/);
  assert.match(caret, /const input =[\s\S]*?frames\.scheduleMove\(\)[\s\S]*?'compositionend'\][\s\S]*?addEventListener\(type, input/);
  assert.match(caret, /'scroll', frames\.scheduleScroll/);
  assert.match(caretStyles, /transition-property: transform;/);
  assert.match(caret, /pointerDown && !selection\?\.isCollapsed/);
  assert.match(caret, /positionCaret\(caret\.style, geometry, previous, native \? 0 : duration\)/);
  assert.match(caret, /!view\.requestAnimationFrame/, 'guard browsers without frame scheduling');
  assert.doesNotMatch(caret, /geometry\.resize|view\.requestAnimationFrame\s*\(/, 'schedule frames only via the cancellable queue');
  assert.match(caret, /content\.getAttribute\('data-conversation-session'\) !== sessionId/);
  assert.match(caret, /nativeBar\?\.getAttribute\('data-plugin'\) !== '@deepseek-ai\/dsh-client-ui-conversation'/);
  assert.match(caret, /key: props\.sessionId/);
  assert.match(caret, /props\.useTheme\(snapshot => snapshot\.active\)/);
  assert.match(caret, /\}, \[sessionId, theme\]\)/);
  assert.match(caret, /base\.abort\(\)/);
  assert.match(caret, /mutationObserver\?\.disconnect\(\)/);
  assert.match(caret, /resizeObserver\?\.disconnect\(\)/);
  assert.match(caret, /frames\.cancel\(\)/);
  assert.match(caret, /blink\.cancel\(\)/);
  assert.match(caret, /duration: 1000, delay: 450, iterations: Infinity, easing: 'steps\(2, end\)'/);
  assert.doesNotMatch(caret, /getAnimations\(|setInterval\(|cloneNode\(|document\.body|editor\.style|editor\.setAttribute/);
});

test('saved preferences from earlier versions receive motion defaults while explicit choices persist', () => {
  const source = readText('client.js');
  const defaultsStart = source.indexOf('    const DEFAULT_PREFS =');
  const defaultsEnd = source.indexOf('    const LOCALE_EN', defaultsStart);
  const readerStart = source.indexOf('    function readStoredPrefs()');
  const readerEnd = source.indexOf('    function writeStoredPrefs(', readerStart);
  assert.ok(defaultsStart > 0 && defaultsEnd > defaultsStart && readerStart > 0 && readerEnd > readerStart);
  const script = `${source.slice(defaultsStart, defaultsEnd)}\nconst STORAGE_KEY = 'test-prefs';\n${source.slice(readerStart, readerEnd)}\nreadStoredPrefs()`;
  const read = raw => vm.runInNewContext(script, { window: { localStorage: { getItem: () => raw } } });
  for (const raw of [null, '{"cleanBrand":false}', '{"messageMotion":"invalid"}', '{"smoothCaret":"false"}', '{"holidaySnow":"false"}', '{malformed']) {
    const prefs = read(raw);
    assert.equal(prefs.motionEnabled, true);
    assert.equal(prefs.messageMotion, true);
    assert.equal(prefs.smoothCaret, true);
    assert.equal(prefs.holidaySnow, true);
    if (raw === '{"cleanBrand":false}') assert.equal(prefs.cleanBrand, false);
  }
  for (const smoothCaret of [false, true]) {
    const chosen = read(JSON.stringify({ motionEnabled: false, messageMotion: false, smoothCaret, holidaySnow: !smoothCaret }));
    assert.equal(chosen.motionEnabled, false);
    assert.equal(chosen.messageMotion, false);
    assert.equal(chosen.smoothCaret, smoothCaret);
    assert.equal(chosen.holidaySnow, !smoothCaret);
  }
});

test('hero snow alignment measures outer grey tray offsets, reacts to resize/phase changes, and cleans up', () => {
  const source = readText('client.js');
  const start = source.indexOf('    /** Measure hero outer tray offsets');
  const end = source.indexOf('    /** Share the conversation motion lifecycle', start);
  assert.ok(start > 0 && end > start);
  const { computeHeroSnowMetrics, installHeroSnowAlignment } = vm.runInNewContext(
    `${source.slice(start, end)}\n({ computeHeroSnowMetrics, installHeroSnowAlignment })`,
    { Math, Number, Array },
  );

  // Exact hero outer tray alignment: card is 5px inset horizontally, 36px below outer tray top.
  assert.deepEqual(
    { ...computeHeroSnowMetrics(
      { left: 295, right: 1065, top: 536, width: 770, height: 82 },
      { left: 290, right: 1070, top: 500, width: 780, height: 34 },
      770, 82,
    ) },
    { bottom: 36, left: -1, right: -1 },
  );
  // Scales back to local CSS px under zoom/transform and rejects invalid geometry.
  assert.deepEqual(
    { ...computeHeroSnowMetrics(
      { left: 300, right: 1070, top: 580, width: 1540, height: 164 },
      { left: 290, right: 1080, top: 500, width: 1560, height: 76 },
      770, 82,
    ) },
    { bottom: 40, left: -1, right: -1 },
  );
  assert.equal(computeHeroSnowMetrics({ left: 0, right: 100, top: 100, width: 100, height: 80 }, { left: 0, right: 100, top: 120, width: 100, height: 30 }, 100, 80), null);

  const nodeAttrs = new Map();
  const nodeStyles = new Map();
  let phase = 'hero';
  let agComposer = '1';
  let rowRect = { left: 290, right: 1070, top: 500, width: 780, height: 34 };
  let cardRect = { left: 295, right: 1065, top: 536, width: 770, height: 82 };
  const resizeCallbacks = [];
  const mutationCallbacks = [];
  let resizeDisconnected = 0;
  let mutationDisconnected = 0;
  let windowResizeRemoved = false;
  let fontsRemoved = false;

  const row = { className: 'x_heroWorkspaceRow', getBoundingClientRect: () => rowRect };
  const hero = { className: 'x_composerStack x_composerHero', children: [row] };
  row.parentElement = hero;
  const card = { offsetWidth: 770, offsetHeight: 82, getBoundingClientRect: () => cardRect };
  const content = {
    getAttribute(name) {
      if (name === 'data-conversation-variant') return 'main';
      if (name === 'data-content-phase') return phase;
      return null;
    },
  };
  const view = {
    ResizeObserver: class {
      constructor(cb) { this.cb = cb; resizeCallbacks.push(cb); }
      observe() {}
      disconnect() { resizeDisconnected += 1; }
    },
    MutationObserver: class {
      constructor(cb) { this.cb = cb; mutationCallbacks.push(cb); }
      observe() {}
      disconnect() { mutationDisconnected += 1; }
    },
    addEventListener() {},
    removeEventListener() { windowResizeRemoved = true; },
  };
  const doc = {
    defaultView: view,
    documentElement: { getAttribute: (name) => (name === 'data-ag-composer' ? agComposer : null) },
    fonts: { addEventListener() {}, removeEventListener() { fontsRemoved = true; } },
  };
  const node = {
    ownerDocument: doc,
    closest(sel) {
      if (sel === '[data-composer-card]') return card;
      if (sel === '[data-conversation-content]') return content;
      if (sel.includes('_composerHero')) return phase === 'hero' ? hero : null;
      if (sel.includes('_composerStack')) return hero;
      return null;
    },
    setAttribute(k, v) { nodeAttrs.set(k, String(v)); },
    removeAttribute(k) { nodeAttrs.delete(k); },
    style: {
      setProperty(k, v) { nodeStyles.set(k, String(v)); },
      removeProperty(k) { nodeStyles.delete(k); },
    },
  };

  const cleanup = installHeroSnowAlignment(node);
  assert.equal(nodeAttrs.get('data-ag-snow-hero'), '1');
  assert.equal(nodeStyles.get('--ag-snow-bottom'), '36px');
  assert.equal(nodeStyles.get('--ag-snow-left'), '-1px');
  assert.equal(nodeStyles.get('--ag-snow-right'), '-1px');

  // Wrapped workspace row grows taller -> ResizeObserver updates bottom lift immediately.
  rowRect = { left: 290, right: 1070, top: 470, width: 780, height: 64 };
  resizeCallbacks.at(-1)();
  assert.equal(nodeStyles.get('--ag-snow-bottom'), '66px');

  // Disabling antigravity composer hides hero snow alignment cleanly.
  agComposer = '0';
  mutationCallbacks.at(-1)();
  assert.equal(nodeAttrs.has('data-ag-snow-hero'), false);
  assert.equal(nodeStyles.size, 0);

  // Re-enabling restores hero alignment, then transitioning hero -> active clears inline hero offsets.
  agComposer = '1';
  mutationCallbacks.at(-1)();
  assert.equal(nodeAttrs.get('data-ag-snow-hero'), '1');
  assert.equal(nodeStyles.get('--ag-snow-bottom'), '66px');

  phase = 'active';
  mutationCallbacks.at(-1)();
  assert.equal(nodeAttrs.has('data-ag-snow-hero'), false);
  assert.equal(nodeStyles.size, 0);

  cleanup();
  assert.ok(resizeDisconnected >= 2);
  assert.equal(mutationDisconnected, 1);
  assert.equal(windowResizeRemoved, true);
  assert.equal(fontsRemoved, true);
});

test('dockkit tab overflow sync marks only genuinely overflowing titles, ignores chat stream noise, and cleans up', () => {
  const source = readText('client.js');
  const start = source.indexOf('    /**\r\n     * Track real horizontal overflow on DockKit tab titles');
  const altStart = start >= 0 ? start : source.indexOf('    /**\n     * Track real horizontal overflow on DockKit tab titles');
  const end = source.indexOf('    /**\r\n     * Resolve self-hosted SIL OFL font URLs', altStart);
  const altEnd = end >= 0 ? end : source.indexOf('    /**\n     * Resolve self-hosted SIL OFL font URLs', altStart);
  assert.ok(altStart > 0 && altEnd > altStart, 'expected installDockkitTabOverflowSync helper in client.js');
  const installDockkitTabOverflowSync = vm.runInNewContext(
    `const TAB_OVERFLOW_ATTR = 'data-ag-tab-overflow';\n${source.slice(altStart, altEnd)}\ninstallDockkitTabOverflowSync`,
    { Set, Array },
  );

  function makeTitle({ clientWidth, scrollWidth, hasInput = false }) {
    const attrs = new Map();
    return {
      nodeType: 1,
      clientWidth,
      scrollWidth,
      hasInput,
      getAttribute(k) { return attrs.has(k) ? attrs.get(k) : null; },
      hasAttribute(k) { return attrs.has(k); },
      setAttribute(k, v) { attrs.set(k, String(v)); },
      removeAttribute(k) { attrs.delete(k); },
      querySelector(sel) { return sel === 'input' && this.hasInput ? {} : null; },
      matches(sel) { return sel.includes('[data-dockkit-tab-title]'); },
      closest(sel) { return sel.includes('[data-dockkit-strip]') ? {} : null; },
    };
  }

  const shortTab = makeTitle({ clientWidth: 73, scrollWidth: 73 });
  const subpixelTab = makeTitle({ clientWidth: 145, scrollWidth: 146 });
  const longTab = makeTitle({ clientWidth: 170, scrollWidth: 240 });
  const hiddenTab = makeTitle({ clientWidth: 0, scrollWidth: 0 });
  const renameTab = makeTitle({ clientWidth: 120, scrollWidth: 200, hasInput: true });
  const titles = [shortTab, subpixelTab, longTab, hiddenTab, renameTab];

  let resizeCb = null;
  let mutationCb = null;
  let resizeDisconnected = 0;
  let mutationDisconnected = 0;
  const observed = new Set();
  const rafQueue = new Map();
  let nextRaf = 1;
  let cancelledRaf = 0;
  let fontListener = null;
  let fontListenerRemoved = false;

  const view = {
    ResizeObserver: class {
      constructor(cb) { resizeCb = cb; }
      observe(el) { observed.add(el); }
      unobserve(el) { observed.delete(el); }
      disconnect() { resizeDisconnected += 1; observed.clear(); }
    },
    MutationObserver: class {
      constructor(cb) { mutationCb = cb; }
      observe() {}
      disconnect() { mutationDisconnected += 1; }
    },
    requestAnimationFrame(fn) {
      const id = nextRaf++;
      rafQueue.set(id, fn);
      return id;
    },
    cancelAnimationFrame(id) {
      if (rafQueue.delete(id)) cancelledRaf += 1;
    },
  };

  const doc = {
    defaultView: view,
    body: { nodeType: 1 },
    fonts: {
      addEventListener(type, fn) { if (type === 'loadingdone') fontListener = fn; },
      removeEventListener(type, fn) { if (type === 'loadingdone' && fn === fontListener) fontListenerRemoved = true; },
    },
    querySelectorAll(sel) {
      if (sel === '[data-dockkit-tab-title]') return titles;
      if (sel === '[data-dockkit-tab-title][data-ag-tab-overflow]') {
        return titles.filter(el => el.hasAttribute('data-ag-tab-overflow'));
      }
      return [];
    },
  };

  const dispose = installDockkitTabOverflowSync(doc);

  // Initial pass: only longTab overflows (> 1px tolerance and no active rename input).
  assert.equal(shortTab.getAttribute('data-ag-tab-overflow'), null);
  assert.equal(subpixelTab.getAttribute('data-ag-tab-overflow'), null);
  assert.equal(longTab.getAttribute('data-ag-tab-overflow'), '1');
  assert.equal(hiddenTab.getAttribute('data-ag-tab-overflow'), null);
  assert.equal(renameTab.getAttribute('data-ag-tab-overflow'), null);
  assert.equal(observed.size, 5);

  // Hidden session tab becomes visible and overflows -> ResizeObserver marks it.
  hiddenTab.clientWidth = 170;
  hiddenTab.scrollWidth = 220;
  resizeCb([{ target: hiddenTab }]);
  assert.equal(hiddenTab.getAttribute('data-ag-tab-overflow'), '1');

  // Chat streaming mutations inside [data-chat-flow] must not schedule any tab sync.
  const chatNode = { nodeType: 1, closest(sel) { return sel.includes('[data-chat-flow]') ? {} : null; } };
  mutationCb([{ type: 'childList', target: chatNode, addedNodes: [{ nodeType: 1 }], removedNodes: [] }]);
  assert.equal(rafQueue.size, 0);

  // Exiting terminal rename inside [data-dockkit-strip] schedules a rAF sync and enables overflow fade.
  renameTab.hasInput = false;
  mutationCb([{ type: 'childList', target: renameTab, addedNodes: [], removedNodes: [] }]);
  assert.equal(rafQueue.size, 1);
  const [rafId, rafFn] = Array.from(rafQueue.entries())[0];
  rafQueue.delete(rafId);
  rafFn();
  assert.equal(renameTab.getAttribute('data-ag-tab-overflow'), '1');

  // Pending rAF + all attributes + observers + font listener clean up cleanly on dispose.
  dispose.sync();
  assert.equal(rafQueue.size, 1);
  dispose();
  assert.equal(cancelledRaf, 1);
  assert.equal(resizeDisconnected, 1);
  assert.equal(mutationDisconnected, 1);
  assert.equal(fontListenerRemoved, true);
  for (const el of titles) {
    assert.equal(el.hasAttribute('data-ag-tab-overflow'), false);
  }
});
