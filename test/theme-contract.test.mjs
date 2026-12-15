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
  assert.ok(pkg.dsh.client.inject.includes('@deepseek-ai/dsh-client-ui-settings-general'));

  for (const key of ['.', './client', './locale/*.json', './icon', './cordis.patch.yml', './package.json']) {
    assert.ok(pkg.exports?.[key], `missing export ${key}`);
  }

  for (const rel of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'LICENSE']) {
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

  const fakeDocument = {
    documentElement: {
      setAttribute(k, v) { attrs.set(k, String(v)); },
      removeAttribute(k) { attrs.delete(k); },
      getAttribute(k) { return attrs.get(k) ?? null; },
    },
    head: fakeHead,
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
        const key = `${options.name}:${options.id ?? 'single'}`;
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
  assert.equal((cssText.match(/\{/g) || []).length, (cssText.match(/\}/g) || []).length, 'CSS braces must be balanced');

  // Regression assertions from UI/UX & DSH runtime review
  assert.doesNotMatch(cssText, /(?<!\[data-slot='root'\] > )\[class\*='_frame'\]/, '_frame must be scoped strictly to AppFrame root');
  assert.doesNotMatch(cssText, /(?<!button)\[class\*='_newSession'\]/, '_newSession must match button only, not nested wrappers');
  assert.match(cssText, /button\[class\*='_trigger'\]:not\(\[class\*='_rail'\]\)/, 'settings trigger must target button only');
  assert.match(cssText, /\[data-slot='conversation\.input\.dock'\] > \[data-slot-item\] > \*/, 'hero tray check must inspect children inside [data-slot-item]');
  assert.match(cssText, /\[data-chat-flow\] \[class\*='_bubble'\]:not\(\[class\*='_bubbleWidth'\]\)/, 'user bubble rule must exclude bubbleWidth wrapper');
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
  assert.equal(attrs.get('data-ag-dot-rail'), '1');
  assert.equal(attrs.get('data-ag-mono-send'), '1');

  assert.equal(activeSlotRegs.get('conversation.hero.brand.mark:single')?.options.priority, -10);
  assert.equal(activeSlotRegs.get('conversation.hero.frame:pixel-whale')?.options.priority, -10);
  assert.equal(activeSlotRegs.get('sidebar.brand.mark:single')?.options.priority, -10);
  assert.equal(activeSlotRegs.get('sidebar.brand.name:single')?.options.priority, -10);
  assert.equal(activeSlotRegs.get('settings.general.item:antigravity-theme-options')?.options.order, 12);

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

  // Settings row toggles cleanBrand cleanly and resets
  const SettingsRow = activeSlotRegs.get('settings.general.item:antigravity-theme-options').component;
  const tree = SettingsRow({ t: (k) => dicts.zh[k] ?? k });
  const listNode = tree.children[1];
  const cleanBrandSwitch = listNode.children[0][0].children[1];
  assert.equal(cleanBrandSwitch.props.role, 'switch');
  assert.equal(cleanBrandSwitch.props['aria-checked'], true);

  cleanBrandSwitch.props.onClick();
  assert.equal(attrs.get('data-ag-clean-brand'), '0');
  assert.equal(activeSlotRegs.has('conversation.hero.frame:pixel-whale'), false);
  assert.equal(activeSlotRegs.has('sidebar.brand.mark:single'), false);

  const resetBtn = tree.children[0].children[1];
  resetBtn.props.onClick();
  assert.equal(attrs.get('data-ag-clean-brand'), '1');
  assert.equal(activeSlotRegs.has('conversation.hero.frame:pixel-whale'), true);
  assert.equal(activeSlotRegs.has('sidebar.brand.mark:single'), true);

  // Complete cleanup on plugin unload
  for (const cleanup of effectCleanups.reverse()) cleanup();
  assert.equal(appendedStyles.length, 0, 'stylesheet must be removed on dispose');
  assert.equal(attrs.size, 0, 'documentElement flags must be cleared on dispose');
  assert.equal(activeTokens.size, 0, 'token overrides must be removed on dispose');
  assert.equal(activeLocales.size, 0, 'locale dictionary must be removed on dispose');
  assert.equal(activeSlotRegs.has('conversation.hero.frame:pixel-whale'), false);
  assert.equal(activeSlotRegs.has('sidebar.brand.mark:single'), false);
});
