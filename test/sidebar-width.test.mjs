import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const CLIENT_SOURCE = readFileSync(join(ROOT, 'client.js'), 'utf8');

function createMockLayoutStore({
  initialSidebar = 280,
  viewportWidth = 1280,
  rightbar = null,
  rightbarTrack = false,
  narrowExpanded = false,
} = {}) {
  let state = {
    panelInfo: { activePanelId: null },
    layoutInfo: {
      sidebar: initialSidebar,
      viewportWidth,
      narrowExpanded,
      rightbar,
      rightbarShown: rightbarTrack,
      rightbarTrack,
      rightbarFullscreen: false,
      rightbarInstant: false,
    },
  };
  const listeners = new Set();
  const notify = () => {
    for (const fn of [...listeners]) fn();
  };
  const store = {
    getSnapshot: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => { listeners.delete(fn); };
    },
    update(mutator) {
      const draft = {
        panelInfo: { ...state.panelInfo },
        layoutInfo: { ...state.layoutInfo },
      };
      mutator(draft);
      state = draft;
      notify();
    },
  };
  const actions = {
    setSidebar(px) {
      store.update((d) => {
        d.layoutInfo.rightbarInstant = false;
        d.layoutInfo.sidebar = Math.min(420, Math.max(264, Math.round(px)));
      });
    },
    toggleSidebar() {
      store.update((d) => {
        d.layoutInfo.rightbarInstant = false;
        if (d.layoutInfo.viewportWidth < 1024) {
          d.layoutInfo.narrowExpanded = !d.layoutInfo.narrowExpanded;
        } else {
          d.layoutInfo.sidebar = d.layoutInfo.sidebar === 0 ? 280 : 0;
        }
      });
    },
  };
  const instance = {
    actions,
    store,
    getSnapshot: () => store.getSnapshot(),
    subscribe: (fn) => store.subscribe(fn),
  };
  return { instance, originalSetSidebar: actions.setSidebar, originalToggleSidebar: actions.toggleSidebar };
}

function mountThemeWithLayout({
  storageInit = {},
  layoutOpts = {},
  registerRootLate = false,
  windowsTitlebar = true,
} = {}) {
  const storage = new Map(Object.entries(storageInit));
  const attrs = new Map();
  const cssVars = new Map();
  if (windowsTitlebar) attrs.set('data-windows-titlebar', '');

  const windowListeners = new Map();
  const dispatchWindow = (type, event) => {
    const set = windowListeners.get(type);
    if (!set) return;
    for (const fn of [...set]) fn(event);
  };

  const rootEl = {
    setAttribute(k, v) { attrs.set(k, String(v)); },
    removeAttribute(k) { attrs.delete(k); },
    getAttribute(k) { return attrs.get(k) ?? null; },
    hasAttribute(k) { return attrs.has(k); },
    style: {
      setProperty(k, v) { cssVars.set(k, String(v)); },
      removeProperty(k) { cssVars.delete(k); },
      getPropertyValue(k) { return cssVars.get(k) ?? ''; },
    },
  };

  const fakeWindow = {
    innerWidth: layoutOpts.viewportWidth ?? 1280,
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => { storage.set(k, String(v)); },
      removeItem: (k) => { storage.delete(k); },
    },
    addEventListener(type, fn) {
      if (!windowListeners.has(type)) windowListeners.set(type, new Set());
      windowListeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      windowListeners.get(type)?.delete(fn);
    },
    matchMedia: () => ({ matches: false }),
    __ModuleLoader__: {
      load(mod) { loaded = mod; },
    },
  };

  let loaded = null;
  const sandbox = {
    window: fakeWindow,
    document: {
      documentElement: rootEl,
      head: { append() {} },
      body: {},
      createElement() {
        return { setAttribute() {}, remove() {}, textContent: '' };
      },
      querySelector: () => null,
    },
    URL,
    setTimeout,
    clearTimeout,
    console,
  };
  vm.runInNewContext(CLIENT_SOURCE, sandbox);

  const mockReact = {
    createElement: (type, props, ...children) => ({ type, props: props ?? {}, children }),
    useState: (init) => [typeof init === 'function' ? init() : init, () => {}],
    useEffect: () => {},
    useId: () => 'id1',
  };
  const plugin = loaded.factory((id) => {
    assert.equal(id, 'react');
    return mockReact;
  });

  const { instance, originalSetSidebar, originalToggleSidebar } = createMockLayoutStore(layoutOpts);
  let rootEntries = registerRootLate
    ? []
    : [{ options: { name: 'root' }, store: { create: () => instance } }];
  const slotListeners = new Map();
  const slotRegs = new Map();
  const cleanups = [];

  const ctx = {
    effect(fn) {
      const d = fn();
      if (typeof d === 'function') cleanups.push(d);
    },
    locale: { register: () => () => {} },
    theme: { overrideTokens: () => () => {} },
    slots: {
      entries(name) {
        return name === 'root' ? rootEntries : [];
      },
      subscribe(name, fn) {
        if (!slotListeners.has(name)) slotListeners.set(name, new Set());
        slotListeners.get(name).add(fn);
        return () => { slotListeners.get(name)?.delete(fn); };
      },
      inject(_name, cb) {
        const d = cb();
        return () => { if (typeof d === 'function') d(); };
      },
      register(options, component) {
        const key = `${options.name}:${options.id ?? 'single'}`;
        slotRegs.set(key, { options, component });
        return () => { slotRegs.delete(key); };
      },
    },
  };

  plugin.apply(ctx);

  return {
    plugin,
    instance,
    originalSetSidebar,
    originalToggleSidebar,
    storage,
    attrs,
    cssVars,
    slotRegs,
    dispatchWindow,
    registerRootNow() {
      rootEntries = [{ options: { name: 'root' }, store: { create: () => instance } }];
      for (const fn of [...(slotListeners.get('root') ?? [])]) fn();
    },
    dispose() {
      for (const fn of cleanups.reverse()) fn();
    },
  };
}

test('first-run migration converts missing, 0, 264, and 280 to 250 while preserving wider custom widths', () => {
  for (const [saved, initial] of [
    [undefined, 280],
    [JSON.stringify({ sidebar: 0, rightbar: null }), 280],
    [JSON.stringify({ sidebar: 264, rightbar: null }), 264],
    [JSON.stringify({ sidebar: 280, rightbar: null }), 280],
  ]) {
    const env = mountThemeWithLayout({
      storageInit: saved ? { 'dsh.layout.widths': saved } : {},
      layoutOpts: { initialSidebar: initial },
    });
    assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 250);
    assert.equal(env.storage.get('dsh-antigravity-theme:sidebar-width:v1'), '250');
    assert.equal(env.attrs.get('data-ag-sidebar-tight'), '1');
    assert.equal(env.cssVars.get('--ag-sidebar-tight-width'), '250px');
    env.dispose();
  }

  const wide = mountThemeWithLayout({
    storageInit: { 'dsh.layout.widths': JSON.stringify({ sidebar: 340, rightbar: null }) },
    layoutOpts: { initialSidebar: 340 },
  });
  assert.equal(wide.instance.getSnapshot().layoutInfo.sidebar, 340);
  assert.equal(wide.storage.get('dsh-antigravity-theme:sidebar-width:v1'), '340');
  assert.equal(wide.attrs.has('data-ag-sidebar-tight'), false);
  wide.dispose();
});

test('attaches cleanly without hard layout inject even when root slot mounts after theme', () => {
  const env = mountThemeWithLayout({ registerRootLate: true, layoutOpts: { initialSidebar: 280 } });
  assert.equal(env.plugin.inject.includes('layout'), false, 'must not hard-depend on layout service');
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 280);
  env.registerRootNow();
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 250);
  assert.equal(env.attrs.get('data-ag-sidebar-tight'), '1');
  env.dispose();
});

test('setSidebar clamps [250, 420], rounds, ignores non-finite values, and syncs tight CSS tracks with or without rightbar', () => {
  const env = mountThemeWithLayout({
    layoutOpts: { initialSidebar: 280, viewportWidth: 1280, rightbar: 420, rightbarTrack: true },
  });
  assert.equal(env.cssVars.get('--ag-sidebar-tight-tracks'), '250px minmax(400px, 1fr) minmax(0px, 420px)');

  env.instance.actions.setSidebar(120);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 250);
  env.instance.actions.setSidebar(263.4);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 263);
  assert.equal(env.cssVars.get('--ag-sidebar-tight-width'), '263px');

  env.instance.actions.setSidebar(Number.NaN);
  env.instance.actions.setSidebar(Number.POSITIVE_INFINITY);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 263);

  env.instance.actions.setSidebar(264);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 264);
  assert.equal(env.attrs.has('data-ag-sidebar-tight'), false);
  assert.equal(env.cssVars.has('--ag-sidebar-tight-tracks'), false);

  env.instance.actions.setSidebar(500);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 420);
  env.dispose();
});

test('collapse writes core 0, remembers expanded width, and restores exact width on expand and reload', () => {
  const env = mountThemeWithLayout({ layoutOpts: { initialSidebar: 280 } });
  env.instance.actions.setSidebar(320);
  env.instance.actions.toggleSidebar();
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 0);
  assert.equal(env.storage.get('dsh-antigravity-theme:sidebar-width:v1'), '320');

  env.instance.actions.toggleSidebar();
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 320);

  env.instance.actions.setSidebar(250);
  env.instance.actions.toggleSidebar();
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 0);
  assert.equal(env.attrs.has('data-ag-sidebar-tight'), false);

  env.instance.actions.toggleSidebar();
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 250);
  assert.equal(env.attrs.get('data-ag-sidebar-tight'), '1');
  env.dispose();

  // Simulate reload after shutdown while collapsed (core resets 0 -> 280) with remembered 315
  const reloaded = mountThemeWithLayout({
    storageInit: { 'dsh-antigravity-theme:sidebar-width:v1': '315' },
    layoutOpts: { initialSidebar: 280 },
  });
  assert.equal(reloaded.instance.getSnapshot().layoutInfo.sidebar, 315);
  reloaded.dispose();
});

test('scoped [data-side=sidebar] pointer compensation corrects outward drag from 250px without affecting non-handle clicks', async () => {
  const env = mountThemeWithLayout({ layoutOpts: { initialSidebar: 280 } });
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 250);

  // Clicking elsewhere (not sidebar handle) must NOT apply drag offset
  env.dispatchWindow('pointerdown', {
    button: 0,
    target: { closest: () => null },
  });
  env.instance.actions.setSidebar(300);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 300);

  // Dragging from 250px on the sidebar handle applies 264 - 250 = 14px offset through pointerup
  env.instance.actions.setSidebar(250);
  env.dispatchWindow('pointerdown', {
    button: 0,
    target: { closest: (sel) => (sel === "[data-side='sidebar']" ? {} : null) },
  });
  // Core reports 264 + dx(80) = 344 -> should resolve to 330
  env.instance.actions.setSidebar(344);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 330);

  // Capture pointerup schedules async reset so React's target-phase final drag still gets offset
  env.dispatchWindow('pointerup', { button: 0 });
  env.instance.actions.setSidebar(344);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 330);

  await new Promise((r) => setTimeout(r, 15));
  // After gesture completes, offset is 0 again
  env.instance.actions.setSidebar(310);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 310);
  env.dispose();
});

test('narrow viewport preserves core narrowExpanded toggle and disabling/unloading restores core actions cleanly', () => {
  const env = mountThemeWithLayout({
    layoutOpts: { initialSidebar: 280, viewportWidth: 900, narrowExpanded: false },
  });
  env.instance.actions.toggleSidebar();
  assert.equal(env.instance.getSnapshot().layoutInfo.narrowExpanded, true);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 250);
  assert.equal(env.attrs.get('data-ag-sidebar-tight'), '1');

  // Toggle compactSidebar OFF in Settings -> General
  const SettingsRow = env.slotRegs.get('settings.general.item:antigravity-theme-options').component;
  const tree = SettingsRow({ t: (k) => k });
  const compactSwitch = tree.children[1].children[0][4].children[1];
  compactSwitch.props.onClick();

  assert.equal(env.instance.actions.setSidebar, env.originalSetSidebar);
  assert.equal(env.instance.actions.toggleSidebar, env.originalToggleSidebar);
  assert.equal(env.attrs.has('data-ag-sidebar-tight'), false);
  env.instance.actions.setSidebar(230);
  assert.equal(env.instance.getSnapshot().layoutInfo.sidebar, 264, 'core 264px floor must resume when toggled off');

  env.dispose();
});
