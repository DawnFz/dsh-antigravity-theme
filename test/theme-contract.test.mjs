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
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.icon, './icon.svg');
  assert.equal(typeof pkg.engines?.dsh, 'string');
  assert.ok(pkg.engines.dsh.includes('0.3.0-rc.1'));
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
      localStorage: {
        getItem(k) { return storage.has(k) ? storage.get(k) : null; },
        setItem(k, v) { storage.set(k, String(v)); },
      },
    },
    document: fakeDocument,
    DOMParser: FakeDOMParser,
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
    useEffect() {},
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

  // Regression assertions covering layout framing, composer, icons, and accessibility contracts
  assert.doesNotMatch(cssNoComments, /(?<!\[data-slot='root'\] > )\[class\*='_frame'\]/, '_frame must be scoped strictly to AppFrame root');
  assert.doesNotMatch(cssNoComments, /(?<!button)\[class\*='_newSession'\]/, '_newSession must match button only, not nested wrappers');
  assert.doesNotMatch(cssNoComments, /\[data-phase\]\s*>\s*header\[data-window-drag\]/, 'header is wrapped in conversation.header slot and cannot use direct child >');
  assert.doesNotMatch(cssNoComments, /\[data-phase\]\s*>\s*\[data-conversation-content\]/, 'conversation content is wrapped in factory slot and cannot use direct child >');
  assert.match(cssNoComments, /button\[class\*='_trigger'\]:not\(\[class\*='_rail'\]\)/, 'settings trigger must target button only');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.dock'\] > \[data-slot-item\] > \*/, 'hero tray check must inspect children inside [data-slot-item]');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.model'\] > :not\(\[data-slot-item\]\)/, 'model selector single-slot child must be ordered to left side of composer toolbar');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.model'\] > \[data-slot-item\] > \*\s*\{\s*order:\s*20;/, 'model selector must be ordered to left side of composer toolbar');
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
  assert.doesNotMatch(cssNoComments, /button\[class\*='_remove'\]:hover\s*\{[^}]*transform:\s*scale\(/, 'attachment remove badge hover must not scale to avoid 1px subpixel jump');
  assert.match(cssNoComments, /\[role='group'\]\[class\*='_rail'\]\s*\{[^}]*padding:\s*7px 7px 1px 1px;/, 'attachment rail must pad top/right so floating remove pill shadow is never clipped');
  assert.match(cssNoComments, /button\[class\*='_primary'\]:has\(> svg > rect\)::before\s*\{[^}]*width:\s*10px;[^}]*height:\s*10px;[^}]*border-radius:\s*1\.5px;/, 'stop button must use pixel-snapped 10x10 coral-red square');
  assert.match(cssNoComments, /button\[class\*='_primary'\]:has\(> svg > rect\)\s*\{\s*order:\s*95;/, 'stop button must sit to the right of send button during concurrent input');
  assert.match(cssNoComments, /button\[class\*='_primary'\]:not\(\[data-sending\]\):not\(:has\(> svg > rect\)\):not\(:has\(> svg > use\)\)::before/, 'send arrow must replace only send icon without hiding spinner, stop, or retry icons');
  assert.match(cssNoComments, /--ag-send-disabled-bg:\s*#e5e6eb;/, 'disabled send button must be visibly light gray in light mode');
  assert.match(cssNoComments, /\[data-composer-card\]\s*\{[^}]*border-radius:\s*18px;/, 'composer card must use 18px Antigravity corner radius');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.attachments'\] > \[class\*='_rail'\]\s*\{[^}]*border-bottom:\s*1px solid var\(--ag-hairline\);/, 'composer attachment strip must include bottom hairline divider');
  assert.match(cssNoComments, /\[data-slot='conversation\.input\.attachments'\] \[class\*='_thumbnail'\]\s*\{[^}]*width:\s*36px;[^}]*height:\s*36px;/, 'composer attachment thumbnails must use compact 36px footprint');
  assert.match(cssNoComments, /\[data-ag-sidebar-tight='1'\][^\n]*:not\(\[data-sidebar-drawer\]\):not\(\[data-sidebar-collapsed\]\)/, '250..263px tight sidebar CSS must exclude drawer and collapsed frames');
  assert.match(cssNoComments, /\[class\*='_sidebarCol'\] > \[data-slot='sidebar'\] > \[class\*='_root'\]:not\(\[class\*='_collapsed'\]\)/, 'expanded sidebar rules must target direct SidebarRoot only so Menu._root never leaks into collapsed rail');
  assert.match(cssNoComments, /\[data-model-menu\]:not\(\[class\*='_settingsMenu'\]\)/, 'left-placed model menu must left-align to trigger without affecting settings model menu');
  assert.match(cssText, /\[data-chat-flow\] \[class\*='_bubble'\]:not\(\[class\*='_bubbleWidth'\]\):not\(\[role='tooltip'\]\)/, 'user bubble rule must exclude bubbleWidth wrapper AND inline Tooltip._bubble');
  assert.match(cssText, /\[data-row-key\]:not\(\[data-row-key='empty'\]\)/, 'sidebar row height must exclude emptyState');
  assert.match(cssText, /\[data-chat-flow\] \.md-code-block/, 'code block styling must target .md-code-block');
  assert.match(cssText, /\[data-turn-process\]/, 'turn process hairline must target [data-turn-process]');
  assert.match(cssText, /:not\(\[data-dockkit-tab-quiet\]\)/, 'quiet single dockkit tab must not be boxed');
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
  assert.equal(activeSlotRegs.get('conversation.input.model.label:single')?.options.priority, -10);
  assert.equal(activeSlotRegs.get('settings.general.item:antigravity-theme-options')?.options.order, 12);
  assert.equal(activeSlotRegs.get('plugins.bundle.config:dsh-antigravity-theme')?.options.key, 'dsh-antigravity-theme');

  // ModelBrandLabel matches official vendor icons cleanly and isolates gradient IDs
  const ModelBrandLabel = activeSlotRegs.get('conversation.input.model.label:single').component;
  const vendorCases = [
    ['deepseek-v4.1-flash', 'DeepSeek V4.1 Flash', 'deepseek'],
    ['gpt-5.4', 'GPT-5.4', 'openai'],
    ['claude-opus-4-6', 'Claude Opus 4.6', 'claude'],
    ['gemini-2.5-pro', 'Gemini 2.5 Pro', 'gemini'],
    ['qwen3-coder-plus', 'Qwen3 Coder Plus', 'qwen'],
    ['glm-4.7', 'GLM-4.7', 'zai'],
    ['kimi-k2-thinking', 'Kimi K2', 'kimi'],
    ['grok-4-fast', 'Grok 4 Fast', 'grok'],
    ['doubao-seed-1.6', 'Doubao Seed 1.6', 'bytedance'],
    ['llama-4-maverick', 'Llama 4', 'meta'],
    ['minimax-m2.5', 'MiniMax M2.5', 'minimax'],
    ['devstral-medium', 'Devstral Medium', 'mistral'],
    ['deepseek-r1-distill-claude', 'DeepSeek R1 Distill', 'deepseek'],
  ];
  for (const [id, name, expectedBrand] of vendorCases) {
    const el = ModelBrandLabel({ provider: { id: 'openrouter', name: 'OpenRouter' }, model: { id, name }, placement: 'option' });
    const iconSpan = el.children[0];
    assert.ok(iconSpan, `expected vendor icon for ${id}`);
    assert.equal(iconSpan.props['data-ag-brand'], expectedBrand, `wrong brand for ${id}`);
    assert.match(iconSpan.props.dangerouslySetInnerHTML.__html, /^<svg\b/);
    assert.doesNotMatch(iconSpan.props.dangerouslySetInnerHTML.__html, /__UID__/);
  }
  const gemA = ModelBrandLabel({ provider: { id: 'google', name: 'Google' }, model: { id: 'gemini-2.5-pro', name: 'Gemini Pro' }, placement: 'option' });
  const gemB = ModelBrandLabel({ provider: { id: 'google', name: 'Google' }, model: { id: 'gemini-2.5-flash', name: 'Gemini Flash' }, placement: 'trigger' });
  assert.notEqual(
    gemA.children[0].props.dangerouslySetInnerHTML.__html,
    gemB.children[0].props.dangerouslySetInnerHTML.__html,
    'multiple gradient vendor icons must receive unique gradient IDs via useId()',
  );
  const customEl = ModelBrandLabel({ provider: { id: 'local', name: 'Local' }, model: { id: 'my-custom-7b', name: 'My Custom 7B' }, placement: 'option' });
  assert.equal(customEl.children[0], null, 'unrecognized custom model must render clean label without false-positive vendor mark');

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
  const tree = SettingsRow({ t: (k) => dicts.zh[k] ?? k });
  const listNode = tree.children[1];
  assert.equal(listNode.children[0].length, 12);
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
  assert.equal(activeSlotRegs.has('conversation.input.model.label:single'), false);

  iconsSwitch.props.onClick();
  assert.equal(attrs.get('data-ag-icons'), '0');
  for (const sym of spriteSymbols) {
    assert.equal(sym.getAttribute('data-orig'), 'yes', `expected ${sym.id} to restore verbatim when icons toggled off`);
  }

  const resetBtn = tree.children[0].children[1];
  resetBtn.props.onClick();
  assert.equal(attrs.get('data-ag-clean-brand'), '1');
  assert.equal(attrs.get('data-ag-model-icons'), '1');
  assert.equal(attrs.get('data-ag-icons'), '1');
  assert.equal(activeSlotRegs.has('conversation.hero.frame:pixel-whale'), true);
  assert.equal(activeSlotRegs.has('sidebar.brand.mark:single'), true);
  assert.equal(activeSlotRegs.has('conversation.input.model.label:single'), true);
  for (const sym of spriteSymbols) {
    assert.equal(sym.getAttribute('data-ag-symbol'), '1', `expected ${sym.id} to re-apply on reset`);
  }

  // Complete cleanup on plugin unload
  for (const cleanup of effectCleanups.reverse()) cleanup();
  assert.equal(appendedStyles.length, 0, 'stylesheet must be removed on dispose');
  assert.equal(attrs.size, 0, 'documentElement flags must be cleared on dispose');
  assert.equal(activeTokens.size, 0, 'token overrides must be removed on dispose');
  assert.equal(activeLocales.size, 0, 'locale dictionary must be removed on dispose');
  assert.equal(activeSlotRegs.has('conversation.hero.frame:pixel-whale'), false);
  assert.equal(activeSlotRegs.has('sidebar.brand.mark:single'), false);
  assert.equal(activeSlotRegs.has('conversation.input.model.label:single'), false);
  for (const sym of spriteSymbols) {
    assert.equal(sym.getAttribute('data-orig'), 'yes', `expected ${sym.id} to restore verbatim on dispose`);
  }
});
