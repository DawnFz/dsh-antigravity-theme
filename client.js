window.__ModuleLoader__.load({
  id: 'dsh-antigravity-theme',
  factory(require) {
    const React = require('react');
    const { createElement: h, useEffect, useId, useState } = React;

    const PACKAGE_ID = 'dsh-antigravity-theme';
    const LOCALE_NS = 'antigravity-theme';
    const STORAGE_KEY = 'dsh-antigravity-theme:prefs:v1';
    const STYLE_ATTR = 'data-dsh-antigravity-theme';

    const DEFAULT_PREFS = Object.freeze({
      cleanBrand: true,
      framedCanvas: true,
      dotRail: true,
      monoSend: true,
    });

    const LOCALE_EN = Object.freeze({
      sectionTitle: 'Antigravity theme',
      sectionDesc: 'Fine-tune Google Antigravity interface elements without restarting.',
      cleanBrandTitle: 'Antigravity mark & clean welcome canvas',
      cleanBrandDesc: 'Show the arched Antigravity mark in the sidebar and home screen, and hide the default whale backdrop.',
      framedCanvasTitle: 'Floating workspace canvas frame',
      framedCanvasDesc: 'Frame the conversation and preview panes as rounded cards inside the #FAFAFA / #131313 shell.',
      dotRailTitle: 'Circular dot turn navigator',
      dotRailDesc: 'Style the left turn rail as minimalist dots matching Antigravity.',
      monoSendTitle: 'Monochrome ink send button',
      monoSendDesc: 'Use Antigravity high-contrast black/white send controls in the composer.',
      resetLabel: 'Reset defaults',
    });

    const LOCALE_ZH = Object.freeze({
      sectionTitle: 'Antigravity 主题外观',
      sectionDesc: '实时微调仿 Google Antigravity 界面细节，无需重启即可生效。',
      cleanBrandTitle: 'Antigravity 标志与纯净欢迎页',
      cleanBrandDesc: '在侧边栏与空白欢迎页显示拱形 A 标志，并隐藏默认鲸鱼背景画布。',
      framedCanvasTitle: '悬浮圆角工作区画布',
      framedCanvasDesc: '在 #FAFAFA / #131313 外壳内以圆角卡片形式承载主对话区与右侧预览区。',
      dotRailTitle: '圆点式对话导航轨',
      dotRailDesc: '将左侧轮次导航条渲染为 Antigravity 风格的极简竖向圆点。',
      monoSendTitle: '黑白极简发送按钮',
      monoSendDesc: '输入框发送按钮采用 Antigravity 标志性的高对比黑白圆形设计。',
      resetLabel: '恢复默认',
    });

    /**
     * Full light/dark --dsw-* token layer calibrated from Antigravity's
     * desktop shell (#FAFAFA light / #131313 dark) and neutral surface hierarchy.
     */
    const THEME_TOKENS = Object.freeze({
      '--dsw-alias-bg-base': { light: '#ffffff', dark: '#1b1b1d' },
      '--dsw-alias-bg-document-preview': { light: '#f7f7f8', dark: '#161618' },
      '--dsw-alias-bg-layer-1': { light: '#ffffff', dark: '#202023' },
      '--dsw-alias-bg-layer-2': { light: '#fafafb', dark: '#242428' },
      '--dsw-alias-bg-layer-3': { light: '#f3f3f5', dark: '#2c2c32' },
      '--dsw-alias-bg-module-platform': { light: '#f3f3f5', dark: '#26262b' },
      '--dsw-alias-bg-multi-select': { light: '#f4f4f6', dark: '#26262b' },
      '--dsw-alias-bg-overlay': { light: '#ebebef', dark: '#323238' },
      '--dsw-alias-bg-skeleton': { light: 'rgba(24, 24, 27, 0.045)', dark: 'rgba(255, 255, 255, 0.06)' },
      '--dsw-alias-bg-mask-1': { light: 'rgba(15, 15, 18, 0.22)', dark: 'rgba(0, 0, 0, 0.56)' },
      '--dsw-alias-bg-mask-2': { light: 'rgba(15, 15, 18, 0.10)', dark: 'rgba(0, 0, 0, 0.24)' },

      '--dsw-alias-border-l1': { light: 'rgba(0, 0, 0, 0.045)', dark: 'rgba(255, 255, 255, 0.055)' },
      '--dsw-alias-border-l2': { light: 'rgba(0, 0, 0, 0.08)', dark: 'rgba(255, 255, 255, 0.095)' },
      '--dsw-alias-border-l2-darkmode-thin': { light: 'rgba(0, 0, 0, 0.08)', dark: 'rgba(255, 255, 255, 0.075)' },
      '--dsw-alias-border-l3': { light: 'rgba(0, 0, 0, 0.10)', dark: 'rgba(255, 255, 255, 0.12)' },
      '--dsw-alias-border-l4': { light: 'rgba(0, 0, 0, 0.14)', dark: 'rgba(255, 255, 255, 0.17)' },
      '--dsw-alias-border-selected': { light: '#a1a1aa', dark: '#71717a' },

      '--dsw-alias-appearance-selected-fill': { light: '#ececef', dark: '#2c2c32' },
      '--dsw-alias-appearance-selected-border': { light: '#18181b', dark: '#e4e4e7' },

      '--dsw-alias-brand-primary': { light: '#18181b', dark: '#f2f2f5' },
      '--dsw-alias-brand-primary-invert': { light: '#18181b', dark: '#f2f2f5' },
      '--dsw-alias-brand-text': { light: '#18181b', dark: '#f2f2f5' },
      '--dsw-alias-brand-primary-new-colorprimary-new-color': { light: '#1a73e8', dark: '#8ab4f8' },

      '--dsw-alias-button-contrast-fill': { light: '#3f424a', dark: '#f2f2f5' },
      '--dsw-alias-button-elevated-fill': { light: '#ffffff', dark: '#26262c' },
      '--dsw-alias-button-floating-fill': { light: '#ffffff', dark: '#242429' },
      '--dsw-alias-button-floating-hover': { light: '#f3f3f6', dark: '#2e2e35' },
      '--dsw-alias-button-ghost-active-border': { light: '#c6c8d0', dark: '#52545e' },
      '--dsw-alias-button-ghost-active-fill': { light: '#e8e8ec', dark: '#2e2e35' },
      '--dsw-alias-button-ghost-active-hover': { light: '#dfdfe5', dark: '#37373f' },
      '--dsw-alias-button-info-fill': { light: '#1a73e8', dark: '#2563eb' },
      '--dsw-alias-button-info-hover': { light: '#1557b0', dark: '#3b82f6' },
      '--dsw-alias-button-primary-dimmed': { light: '#e5e5ea', dark: '#323238' },
      '--dsw-alias-button-primary-fill': { light: '#18181b', dark: '#f2f2f5' },
      '--dsw-alias-button-primary-hover': { light: '#2e2e34', dark: '#e0e0e6' },

      '--dsw-alias-card-fill': { light: '#ffffff', dark: '#222226' },
      '--dsw-alias-card-fill-hover': { light: '#f7f7f9', dark: '#2a2a30' },
      '--dsw-alias-settings-card-fill': { light: '#ffffff', dark: '#222226' },
      '--dsw-alias-settings-card-stroke': { light: 'rgba(0, 0, 0, 0.08)', dark: 'rgba(255, 255, 255, 0.10)' },

      '--dsw-alias-interactive-bg-active': { light: 'rgba(24, 24, 27, 0.09)', dark: 'rgba(255, 255, 255, 0.115)' },
      '--dsw-alias-interactive-bg-hover-accent': { light: 'rgba(24, 24, 27, 0.11)', dark: 'rgba(255, 255, 255, 0.15)' },
      '--dsw-alias-interactive-bg-hover-solid': { light: '#efefef', dark: '#2a2a30' },
      '--dsw-alias-interactive-bg-hover': { light: 'rgba(24, 24, 27, 0.048)', dark: 'rgba(255, 255, 255, 0.065)' },

      '--dsw-alias-label-caption': { light: '#767984', dark: '#848793' },
      '--dsw-alias-label-dimmed': { light: '#c4c6ce', dark: '#4a4c56' },
      '--dsw-alias-label-document-preview': { light: '#555861', dark: '#b4b6be' },
      '--dsw-alias-label-on-color': { light: '#ffffff', dark: '#ffffff' },
      '--dsw-alias-label-primary-bluish': { light: '#1f2937', dark: '#e5e7eb' },
      '--dsw-alias-label-primary-dimmed': { light: '#27272a', dark: '#e4e4e8' },
      '--dsw-alias-label-primary-foreground': { light: '#ffffff', dark: '#111113' },
      '--dsw-alias-label-primary-inverted': { light: '#ffffff', dark: '#18181b' },
      '--dsw-alias-label-primary': { light: '#18181b', dark: '#f2f2f5' },
      '--dsw-alias-label-secondary': { light: '#4e515a', dark: '#b8bac2' },
      '--dsw-alias-label-tertiary': { light: '#636670', dark: '#9c9fa9' },
      '--dsw-alias-menu-icon': { light: '#3f424a', dark: '#d4d6dc' },
      '--dsw-alias-link': { light: '#1a73e8', dark: '#8ab4f8' },

      '--dsw-alias-markdown-citation': { light: '#efefef', dark: '#2a2a30' },
      '--dsw-alias-markdown-code-block-banner': { light: '#f3f3f6', dark: '#202024' },
      '--dsw-alias-markdown-code-block': { light: '#f8f8fa', dark: '#17171a' },
      '--dsw-alias-markdown-code-segment-selected': { light: '#ffffff', dark: '#2c2c32' },
      '--dsw-alias-markdown-code-segment-unselected': { light: '#efefef', dark: '#1e1e22' },
      '--dsw-alias-markdown-inline-code': { light: '#f2f3f5', dark: '#28282f' },
      '--dsw-alias-markdown-placeholder': { light: '#f4f4f6', dark: '#242429' },
      '--dsw-alias-markdown-tag': { light: '#f2f3f5', dark: '#28282f' },

      '--dsw-alias-file-diff-added-bg': { light: 'rgb(232, 246, 236)', dark: 'rgb(24, 44, 31)' },
      '--dsw-alias-file-diff-added-gutter': { light: 'rgb(239, 249, 241)', dark: 'rgb(18, 34, 24)' },
      '--dsw-alias-file-diff-added-marker': { light: '#188038', dark: '#4ade80' },
      '--dsw-alias-file-diff-deleted-bg': { light: 'rgb(253, 233, 231)', dark: 'rgb(56, 26, 25)' },
      '--dsw-alias-file-diff-deleted-gutter': { light: 'rgb(254, 240, 238)', dark: 'rgb(42, 19, 18)' },
      '--dsw-alias-file-diff-deleted-marker': { light: '#d93025', dark: '#f87171' },

      '--dsw-alias-scrollbar-bg-l1': { light: 'rgba(0, 0, 0, 0.13)', dark: 'rgba(255, 255, 255, 0.15)' },
      '--dsw-alias-scrollbar-bg-l2': { light: 'rgba(0, 0, 0, 0.16)', dark: 'rgba(255, 255, 255, 0.19)' },
      '--dsw-alias-scrollbar-hover-l1': { light: 'rgba(0, 0, 0, 0.26)', dark: 'rgba(255, 255, 255, 0.28)' },
      '--dsw-alias-scrollbar-hover-l2': { light: 'rgba(0, 0, 0, 0.30)', dark: 'rgba(255, 255, 255, 0.33)' },

      '--dsw-alias-state-business-primary': { light: '#1a73e8', dark: '#8ab4f8' },
      '--dsw-alias-state-business-tertiary': { light: '#eef3fd', dark: '#1f2a3d' },
      '--dsw-alias-state-success-primary': { light: '#188038', dark: '#34d399' },
      '--dsw-alias-state-error-primary': { light: '#d93025', dark: '#f87171' },
      '--dsw-alias-switch-thumb': { light: '#ffffff', dark: '#d8dae2' },
      '--dsw-alias-toast-bg': { light: '#1c1c20', dark: '#2e2e34' },
      '--dsw-alias-toast-label': { light: '#ffffff', dark: '#f2f2f5' },
      '--dsw-alias-tooltip-bg': { light: '#1c1c20', dark: '#2e2e34' },
      '--dsw-alias-tooltip-label': { light: '#ffffff', dark: '#f2f2f5' },
      '--dsw-alias-hovercard-bg': { light: '#1c1c20', dark: '#26262c' },
      '--dsw-alias-trajectory-accent': { light: '#1a73e8', dark: '#8ab4f8' },
      '--dsw-alias-turn-trigger-bg': { light: '#f7f7f9', dark: '#222226' },
      '--dsw-alias-turn-trigger-bg-hover': { light: '#f0f0f3', dark: '#2a2a30' },

      '--dsw-specific-bubble': { light: '#ffffff', dark: '#25252a' },
      '--dsw-specific-bubble-highlight': { light: '#f0f0f4', dark: '#34343c' },
      '--dsw-specific-input-major': { light: '#ffffff', dark: '#222226' },
      '--dsw-specific-login-input': { light: '#fafafa', dark: '#1a1a1d' },
      '--dsw-menu-surface-fill': { light: 'rgba(255, 255, 255, 0.97)', dark: 'rgba(34, 34, 38, 0.97)' },
      '--dsw-alias-menu-group-header-fill': { light: 'rgba(255, 255, 255, 0.98)', dark: 'rgba(34, 34, 38, 0.98)' },
      '--dsw-specific-menu': { light: 'rgba(255, 255, 255, 0.97)', dark: 'rgba(34, 34, 38, 0.97)' },
      '--dsw-specific-selector': { light: '#f3f3f5', dark: '#2b2b31' },
      '--dsw-specific-sidebar-fill': { light: '#fafafa', dark: '#131313' },
      '--dsw-specific-sidebar-nav-item-active': { light: '#e4e4e8', dark: '#2c2c32' },
      '--dsw-specific-sidebar-nav-item-active-accent': { light: '#eaeaeE', dark: '#26262c' },
      '--dsw-specific-tip': { light: '#f4f4f6', dark: '#28282e' },
    });

    /**
     * Sculpted Antigravity-inspired skin stylesheet.
     * Targets stable semantic data-* / ARIA attributes and scoped DSH module
     * suffixes, keeping all animations, drag handles, sticky code banners,
     * collapsed rails, drawers, and modals intact in both light and dark modes.
     */
    const THEME_CSS = `
/* ── Antigravity Surface Tokens & Corner Geometry ───────────────────────── */
:root[data-ag-theme='1'] {
  --dsw-corner-shape: round;
  --dsw-radius-xs: 5px;
  --dsw-radius-sm: 8px;
  --dsw-radius-md: 8px;
  --dsw-radius-lg: 12px;
  --dsw-radius-xl: 16px;
  --dsw-radius-panel: 16px;
  --dsw-menu-backdrop-filter: blur(16px) saturate(120%);

  --ag-frame-border: rgba(0, 0, 0, 0.065);
  --ag-frame-shadow: 0 1px 2px rgba(0, 0, 0, 0.025);
  --ag-hairline: rgba(0, 0, 0, 0.06);
  --ag-new-btn-bg: #eaeaea;
  --ag-new-btn-hover: #e1e1e5;
  --ag-new-btn-border: rgba(0, 0, 0, 0.055);
  --ag-active-row-border: rgba(0, 0, 0, 0.04);
  --ag-composer-tray-bg: #f6f6f8;
  --ag-composer-tray-border: rgba(0, 0, 0, 0.075);
  --ag-composer-halo: #f6f6f8;
  --ag-composer-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.085),
    0 0 0 4px var(--ag-composer-halo),
    0 0 0 5px rgba(0, 0, 0, 0.03),
    0 2px 10px rgba(0, 0, 0, 0.035);
  --ag-composer-shadow-focus:
    0 0 0 1px rgba(24, 24, 27, 0.20),
    0 0 0 4px #f3f3f6,
    0 0 0 5px rgba(0, 0, 0, 0.045),
    0 4px 16px rgba(0, 0, 0, 0.055);
  --ag-composer-hero-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.085),
    0 2px 8px rgba(0, 0, 0, 0.03);
  --ag-composer-hero-shadow-focus:
    0 0 0 1px rgba(24, 24, 27, 0.22),
    0 4px 14px rgba(0, 0, 0, 0.055);
  --ag-bubble-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.075),
    0 2px 8px rgba(0, 0, 0, 0.045),
    0 1px 2px rgba(0, 0, 0, 0.025);
  --ag-popup-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.08),
    0 10px 30px rgba(0, 0, 0, 0.09),
    0 2px 8px rgba(0, 0, 0, 0.04);
  --ag-send-bg: #141416;
  --ag-send-hover: #2c2c32;
  --ag-send-fg: #ffffff;
  --ag-send-disabled-bg: #e4e4e9;
  --ag-send-disabled-fg: #767984;
  --ag-rail-dot: #d4d5da;
  --ag-code-border: rgba(0, 0, 0, 0.065);
  --ag-tab-strip-bg: #fafafa;
  --ag-tab-active-bg: #ffffff;
  --ag-pill-bg: #f3f3f5;
  --ag-pill-hover: #e9e9ed;
  --ag-switch-off-bg: #c6c8d1;
}

:root[data-ag-theme='1'] body[data-ds-dark-theme] {
  --ag-frame-border: rgba(255, 255, 255, 0.075);
  --ag-frame-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
  --ag-hairline: rgba(255, 255, 255, 0.07);
  --ag-new-btn-bg: #232327;
  --ag-new-btn-hover: #2c2c32;
  --ag-new-btn-border: rgba(255, 255, 255, 0.075);
  --ag-active-row-border: rgba(255, 255, 255, 0.06);
  --ag-composer-tray-bg: #17171a;
  --ag-composer-tray-border: rgba(255, 255, 255, 0.085);
  --ag-composer-halo: #161619;
  --ag-composer-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.10),
    0 0 0 4px var(--ag-composer-halo),
    0 0 0 5px rgba(255, 255, 255, 0.04),
    0 4px 16px rgba(0, 0, 0, 0.32);
  --ag-composer-shadow-focus:
    0 0 0 1px rgba(255, 255, 255, 0.22),
    0 0 0 4px #18181c,
    0 0 0 5px rgba(255, 255, 255, 0.06),
    0 6px 20px rgba(0, 0, 0, 0.42);
  --ag-composer-hero-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.10),
    0 3px 12px rgba(0, 0, 0, 0.28);
  --ag-composer-hero-shadow-focus:
    0 0 0 1px rgba(255, 255, 255, 0.22),
    0 6px 18px rgba(0, 0, 0, 0.38);
  --ag-bubble-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.085),
    0 2px 10px rgba(0, 0, 0, 0.28);
  --ag-popup-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.10),
    0 12px 34px rgba(0, 0, 0, 0.48),
    0 2px 10px rgba(0, 0, 0, 0.28);
  --ag-send-bg: #f2f2f5;
  --ag-send-hover: #ffffff;
  --ag-send-fg: #111113;
  --ag-send-disabled-bg: #323239;
  --ag-send-disabled-fg: #8c8f9b;
  --ag-rail-dot: #44464f;
  --ag-code-border: rgba(255, 255, 255, 0.08);
  --ag-tab-strip-bg: #17171a;
  --ag-tab-active-bg: #242429;
  --ag-pill-bg: #28282f;
  --ag-pill-hover: #32323a;
  --ag-switch-off-bg: #484a54;
}

/* ── 1. Outer Shell & Framed Rounded Workspace Canvas (AppFrame Only) ───── */
:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) {
  background: var(--dsw-specific-sidebar-fill);
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_sidebarCol'] {
  border-right: none;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] {
  box-sizing: border-box;
  background: var(--dsw-specific-sidebar-fill);
  border-left: none;
  border-radius: 0;
  padding: 6px 8px 8px 0;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-windows-titlebar] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] {
  padding-top: 0;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer])[data-sidebar-collapsed] > [class*='_centerCol'] {
  padding-left: 8px;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-collapsed]) > [class*='_centerCol'] {
  padding-right: 6px;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel'] {
  background: var(--dsw-alias-bg-base);
  border-radius: 14px;
  border: 1px solid var(--ag-frame-border);
  box-shadow: var(--ag-frame-shadow);
  overflow: hidden;
}

/* Right preview pane: companion framed card only when docked on desktop;
   omitting [data-sidebar-right-open] preserves the 300ms close slide. */
:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [data-rightbar-col] {
  background: var(--dsw-specific-sidebar-fill);
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) {
  box-sizing: border-box;
  padding: 6px 8px 8px 0;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-windows-titlebar] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) {
  padding-top: 0;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-host='dock'][data-dockkit-column='0'] > [class*='_tabHost'] {
  border-left: none;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-host='dock'] {
  border-radius: 14px;
  border: 1px solid var(--ag-frame-border);
  box-shadow: var(--ag-frame-shadow);
  background: var(--dsw-alias-bg-base);
  overflow: hidden;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-host='dock'][data-dockkit-column='0']:not(:last-of-type) {
  border-radius: 14px 0 0 14px;
  border-right: none;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-host='dock']:not([data-dockkit-column='0']):not(:last-of-type) {
  border-radius: 0;
  border-inline: none;
}

:root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-host='dock']:not([data-dockkit-column='0']):last-of-type {
  border-radius: 0 14px 14px 0;
  border-left: none;
}

@media (max-width: 767.98px) {
  :root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'],
  :root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer])[data-sidebar-collapsed] > [class*='_centerCol'],
  :root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-collapsed]) > [class*='_centerCol'] {
    padding: 0;
  }
  :root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel'] {
    border-radius: 0;
    border: none;
    box-shadow: none;
  }
  :root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) {
    padding: 0;
  }
  :root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-host='dock'] {
    border-radius: 0;
    border: none;
    box-shadow: none;
  }
}

/* Keep macOS window vibrancy transparent behind framed cards only when framedCanvas is active */
:root[data-ag-theme='1'][data-ag-framed='1'][data-platform='darwin'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]),
:root[data-ag-theme='1'][data-ag-framed='1'][data-platform='darwin'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'],
:root[data-ag-theme='1'][data-ag-framed='1'][data-platform='darwin'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [data-rightbar-col] {
  background: transparent;
}

/* ── 2. Left Sidebar (Antigravity Crisp Neutral Chrome) ─────────────────── */
:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] {
  height: 46px;
  padding: 6px 2px 4px 6px;
}

:root[data-ag-theme='1'][data-windows-titlebar] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] {
  height: 40px;
  padding: 0 2px 0 0;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_brandIdentity'] {
  gap: 7px;
}

/* "+ New Session" button: left-aligned soft muted pill bar (Screenshots 1-4) */
:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) [class*='_newSessionRow'] {
  margin: 2px 3px 6px;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) button[class*='_newSession'] {
  height: 34px;
  padding: 0 11px;
  justify-content: flex-start;
  border-radius: 8px;
  border: 1px solid var(--ag-new-btn-border);
  background: var(--ag-new-btn-bg);
  color: var(--dsw-alias-label-primary);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 20px;
  box-shadow: none;
  transition: background-color 120ms ease, border-color 120ms ease;
}

@media (hover: hover) {
  :root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) button[class*='_newSession']:hover {
    background: var(--ag-new-btn-hover);
  }
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) [class*='_newSessionContent'] {
  justify-content: flex-start;
  gap: 8px;
}

/* Global nav rows (Automation, Plugins, etc.) — preserve trailing room for unpin action */
:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) [class*='_panelEntry'] {
  border-radius: 8px;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) [class*='_panelRow'] {
  min-height: 30px;
  padding-block: 4px;
  padding-inline-start: 9px;
  border-radius: 8px;
  font-size: 13.5px;
  line-height: 20px;
  gap: 8px;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) [class*='_panelEntryActive'] {
  background-color: var(--dsw-specific-sidebar-nav-item-active);
  box-shadow: inset 0 0 0 1px var(--ag-active-row-border);
}

/* Section headers ("Projects", "Sessions") */
:root[data-ag-theme='1'] [data-sidebar-workspace-header] {
  height: 30px;
  margin-top: 8px;
  font-size: 12px;
  font-weight: 400;
  color: var(--dsw-alias-label-tertiary);
}

/* Workspace & Session rows (excluding the empty-list placeholder) */
:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key]:not([data-row-key='empty']) {
  height: 30px;
  border-radius: 8px;
  transition: background-color 100ms ease;
}

:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key]:not([data-row-key='empty']) [class*='_title'] {
  font-size: 13px;
  line-height: 18px;
}

:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key]:not([data-row-key='empty'])[aria-selected='true'] {
  background-color: var(--dsw-specific-sidebar-nav-item-active);
  box-shadow: inset 0 0 0 1px var(--ag-active-row-border);
}

:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key]:not([data-row-key='empty'])[aria-selected='true'] [class*='_title'] {
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key]:not([data-row-key='empty']) [class*='_time'] {
  font-size: 11px;
  color: var(--dsw-alias-label-caption);
}

/* Bottom Settings row (target button only, never _triggerRow / _triggerLabel) */
:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_settingsArea'] button[class*='_trigger']:not([class*='_rail']) {
  height: 34px;
  border-radius: 8px;
  font-size: 13.5px;
  line-height: 20px;
  gap: 8px;
}

/* ── 3. Conversation Header & Breadcrumb Strip ──────────────────────────── */
:root[data-ag-theme='1'] [data-conversation-region] header[data-window-drag],
:root[data-ag-theme='1'] [class*='_mainPanel'] header[data-window-drag] {
  border-bottom-color: var(--ag-hairline);
}

:root[data-ag-theme='1'] [class*='_mainPanel'] header[data-window-drag] [class*='_crumb'] {
  font-size: 13px;
}

/* ── 4. Welcome / Empty Hero State (Screenshot 1) ───────────────────────── */
:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-home-whale] {
  display: none;
}

:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-phase='hero'] [class*='_headline'],
:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-content-phase='hero'] [class*='_headline'] {
  flex-direction: column;
  row-gap: 16px;
  margin-bottom: 18px;
  font-size: 24px;
  line-height: 32px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'] [data-phase='hero'] [class*='_previewBadge'],
:root[data-ag-theme='1'] [data-content-phase='hero'] [class*='_previewBadge'] {
  background: var(--ag-pill-bg);
  color: var(--dsw-alias-label-tertiary);
  border-color: var(--dsw-alias-border-l2);
  font-size: 11px;
  line-height: 16px;
  padding: 1px 7px;
}

/* Nested two-tier Antigravity Hero Composer Tray (Screenshot 1) */
:root[data-ag-theme='1'] [class*='_composerHero'] > [class*='_heroWorkspaceRow'] {
  box-sizing: border-box;
  margin: 6px var(--dsh-composer-side-clearance) 2px;
  padding: 5px 12px;
  border-radius: 14px;
  background: var(--ag-composer-tray-bg);
  border: 1px solid var(--ag-composer-tray-border);
  gap: 4px;
}

/* Tuck hero workspace strip cleanly behind the white input card whenever the
   list-slot dock renders no visible children (empty [data-slot-item] wrappers stay invisible). */
:root[data-ag-theme='1'] [class*='_composerHero'] > [class*='_heroWorkspaceRow']:not(:has(+ [data-slot='conversation.input.dock'] > [data-slot-item] > *, + [data-slot='conversation.input.dock'] > [data-slot-error])) {
  margin-bottom: -24px;
  padding: 6px 12px 26px;
  border-radius: 18px 18px 0 0;
  border-bottom: none;
}

:root[data-ag-theme='1'] [class*='_composerHero'] > [class*='_heroWorkspaceRow'] button[class*='_workspace'] {
  min-height: 26px;
  padding: 0 7px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}

:root[data-ag-theme='1'] [class*='_composerHero'] > [class*='_heroWorkspaceRow'] button[class*='_workspace'] [class*='_folder'] {
  color: var(--dsw-alias-label-tertiary);
}

:root[data-ag-theme='1'] [class*='_composerHero'] > [class*='_heroWorkspaceRow'] button[class*='_workspace']:hover {
  color: var(--dsw-alias-label-primary);
}

/* ── 5. Signature Antigravity Double-Bezel Composer (Screenshots 1-4) ───── */
:root[data-ag-theme='1'] [data-composer-card] {
  position: relative;
  z-index: 1;
  border-radius: 16px;
  padding-top: 10px;
  gap: 8px;
  background: var(--dsw-specific-input-major);
  transition: box-shadow 150ms ease;
}

:root[data-ag-theme='1'] [data-composer-card]:not([class*='_cardWorkspaceTrigger']) {
  box-shadow: var(--ag-composer-shadow);
}

:root[data-ag-theme='1'] [data-composer-card]:not([class*='_cardWorkspaceTrigger']):focus-within {
  box-shadow: var(--ag-composer-shadow-focus);
}

:root[data-ag-theme='1'] [class*='_composerHero'] [data-composer-card]:not([class*='_cardWorkspaceTrigger']) {
  box-shadow: var(--ag-composer-hero-shadow);
}

:root[data-ag-theme='1'] [class*='_composerHero'] [data-composer-card]:not([class*='_cardWorkspaceTrigger']):focus-within {
  box-shadow: var(--ag-composer-hero-shadow-focus);
}

:root[data-ag-theme='1'] [data-composer-card] [data-composer-input] {
  padding: 4px 10px 0 16px;
}

:root[data-ag-theme='1'] [data-composer-card] [data-composer-placeholder] {
  inset: 4px 10px auto 16px;
  color: var(--dsw-alias-label-caption);
}

:root[data-ag-theme='1'] [data-composer-card] > [class*='_row'] {
  padding: 4px 10px 9px 10px;
  gap: 8px;
}

:root[data-ag-theme='1'] [data-composer-card] [class*='_tools'],
:root[data-ag-theme='1'] [data-composer-card] [class*='_modes'],
:root[data-ag-theme='1'] [data-composer-card] [class*='_trailing'],
:root[data-ag-theme='1'] [data-composer-card] [class*='_standardControls'] {
  gap: 6px;
}

/* Ghost "+" button (matches Antigravity's clean borderless "+" in toolbar) */
:root[data-ag-theme='1'] [data-composer-card] button[class*='_add'] {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  transition: background-color 120ms ease, color 120ms ease;
}

@media (hover: hover) {
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_add']:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

/* Inline model & permission triggers (keep right chevron room on native <select>) */
:root[data-ag-theme='1'] [data-composer-card] button[class*='_trigger'] {
  height: 28px;
  border-radius: 8px;
  padding-inline: 8px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
  transition: background-color 120ms ease, color 120ms ease;
}

:root[data-ag-theme='1'] [data-composer-card] select[class*='_select'] {
  height: 28px;
  border-radius: 8px;
  padding: 0 20px 0 8px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
  transition: background-color 120ms ease, color 120ms ease;
}

@media (hover: hover) {
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_trigger']:hover:not(:disabled),
  :root[data-ag-theme='1'] [data-composer-card] select[class*='_select']:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

/* Permission trigger subtle pill fill matching Screenshot 1 */
:root[data-ag-theme='1'] [data-composer-card] [data-slot='conversation.input.permission'] button[class*='_trigger'] {
  background: var(--ag-pill-bg);
  padding: 0 8px 0 9px;
}

@media (hover: hover) {
  :root[data-ag-theme='1'] [data-composer-card] [data-slot='conversation.input.permission'] button[class*='_trigger']:hover:not(:disabled) {
    background: var(--ag-pill-hover);
  }
}

/* High-contrast monochrome Antigravity Send / Stop button */
:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary'] {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: var(--ag-send-bg);
  color: var(--ag-send-fg);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.10);
  transition: background-color 120ms ease, transform 100ms ease, opacity 120ms ease;
}

@media (hover: hover) {
  :root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:hover:not(:disabled) {
    background: var(--ag-send-hover);
  }
}

:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:active:not(:disabled) {
  transform: scale(0.95);
}

:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:disabled:not([data-sending]) {
  opacity: 1;
  background: var(--ag-send-disabled-bg);
  color: var(--ag-send-disabled-fg);
  box-shadow: none;
}

/* ── 6. Floating White User Message Bubble (Screenshots 2-4) ────────────── */
:root[data-ag-theme='1'] [data-chat-flow] [class*='_bubble']:not([class*='_bubbleWidth']) {
  border-radius: 16px;
  padding: 10px 16px;
  background: var(--dsw-specific-bubble);
  box-shadow: var(--ag-bubble-shadow);
}

/* ── 7. Circular Dot Turn Navigator Rail (Screenshots 2-3) ──────────────── */
:root[data-ag-theme='1'][data-ag-dot-rail='1'] [data-conversation-scroll] button[data-index][class*='_mark']::before {
  left: 8px;
  width: 5px;
  height: 5px;
  border-radius: 999px;
  background: var(--ag-rail-dot);
  transform: translateY(-50%) scale(1);
  transform-origin: center;
  transition: transform 140ms ease, background-color 140ms ease, opacity 140ms ease;
}

:root[data-ag-theme='1'][data-ag-dot-rail='1'] [data-conversation-scroll] button[data-index][class*='_markUnloaded']::before {
  left: 8.5px;
  width: 4px;
  height: 4px;
  transform: translateY(-50%) scale(1);
  opacity: 0.55;
}

:root[data-ag-theme='1'][data-ag-dot-rail='1'] [data-conversation-scroll] button[data-index][class*='_markPreview']::before {
  background: var(--dsw-alias-label-tertiary);
  transform: translateY(-50%) scale(1.25);
}

:root[data-ag-theme='1'][data-ag-dot-rail='1'] [data-conversation-scroll] button[data-index][class*='_markActive']::before,
:root[data-ag-theme='1'][data-ag-dot-rail='1'] [data-conversation-scroll] button[data-index][aria-current='true']::before {
  background: var(--dsw-alias-label-primary);
  transform: translateY(-50%) scale(1.28);
}

:root[data-ag-theme='1'][data-ag-dot-rail='1'] [data-conversation-scroll] button[data-index][class*='_mark']:focus-visible::before {
  background: var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  transform: translateY(-50%) scale(1.32);
}

/* ── 8. Popups, Dropdown Menus & Right DockKit Tabs ─────────────────────── */
:root[data-ag-theme='1'] [data-menu-material='translucent'],
:root[data-ag-theme='1'] [data-menu-backing],
:root[data-ag-theme='1'] [data-menu-popup],
:root[data-ag-theme='1'] [data-model-menu] {
  border-radius: 14px;
}

:root[data-ag-theme='1'] [data-menu-material='translucent'],
:root[data-ag-theme='1'] [data-menu-popup],
:root[data-ag-theme='1'] [data-model-menu] {
  box-shadow: var(--ag-popup-shadow);
}

:root[data-ag-theme='1'] [data-menu-popup],
:root[data-ag-theme='1'] [data-model-menu] {
  padding: 5px;
}

:root[data-ag-theme='1'] [data-menu-material='translucent'] [role='menuitem'],
:root[data-ag-theme='1'] [data-menu-popup] [role='menuitem'],
:root[data-ag-theme='1'] [data-model-menu] [class*='_option'],
:root[data-ag-theme='1'] [data-model-menu] [class*='_cell'] {
  border-radius: 8px;
}

:root[data-ag-theme='1'] [data-dockkit-host='dock'] [class*='_tabStrip'] {
  background: var(--ag-tab-strip-bg);
  border-bottom: 1px solid var(--ag-hairline);
  padding-bottom: 6px;
}

:root[data-ag-theme='1'] [data-dockkit-tab][aria-selected='true']:not([data-dockkit-tab-quiet]) {
  background: var(--ag-tab-active-bg);
  box-shadow: 0 0 0 1px var(--ag-hairline);
}

/* ── 9. Tool Rows, Inline Code, Code Blocks & Preset Compatibility ──────── */
:root[data-ag-theme='1'] [data-chat-flow] code:not(pre code) {
  border: 1px solid var(--ag-code-border);
  border-radius: 5px;
}

/* Keep sticky code-block banners functional (never apply overflow: hidden here) */
:root[data-ag-theme='1'] [data-chat-flow] .md-code-block {
  --dsl-code-block-border-radius: 10px;
  border: 1px solid var(--ag-code-border);
  border-radius: 10px;
}

:root[data-ag-theme='1'] [data-turn-process] {
  border-bottom-color: var(--ag-hairline);
}

/* Seamless styling for dsh-antigravity-preset step pills & lists */
:root[data-ag-theme='1'] .antigravity-steps-list {
  border-color: var(--ag-frame-border);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.025);
  border-radius: 10px;
}

/* ── 10. Settings Row Controls (Scoped under .ag-theme-settings) ────────── */
.ag-theme-settings {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}

.ag-theme-settings-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.ag-theme-settings-heading {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.ag-theme-settings-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
  color: var(--dsw-alias-label-primary);
}

.ag-theme-settings-desc {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}

.ag-theme-settings-reset {
  flex: none;
  height: 28px;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}

.ag-theme-settings-reset:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-primary);
}

.ag-theme-settings-reset:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.ag-theme-settings-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ag-theme-settings-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-module-platform);
}

.ag-theme-settings-copy {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.ag-theme-settings-item-title {
  font-size: 13px;
  font-weight: 500;
  line-height: 19px;
  color: var(--dsw-alias-label-primary);
}

.ag-theme-settings-item-desc {
  font-size: 12px;
  line-height: 17px;
  color: var(--dsw-alias-label-tertiary);
}

.ag-theme-switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: var(--ag-switch-off-bg);
  cursor: pointer;
  transition: background-color 140ms ease;
}

.ag-theme-switch[aria-checked='true'] {
  background: var(--dsw-alias-brand-primary);
}

.ag-theme-switch:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.ag-theme-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: var(--dsw-alias-switch-thumb);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.22);
  transition: transform 140ms ease, background-color 140ms ease;
}

.ag-theme-switch[aria-checked='true'] .ag-theme-switch-thumb {
  background: var(--dsw-alias-label-primary-foreground);
  transform: translateX(16px);
}

.ag-brand-wordmark {
  display: inline-flex;
  align-items: center;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  :root[data-ag-theme='1'] [data-composer-card],
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_add'],
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_trigger'],
  :root[data-ag-theme='1'] [data-composer-card] select[class*='_select'],
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_primary'],
  :root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_root']:not([class*='_collapsed']) button[class*='_newSession'],
  :root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key]:not([data-row-key='empty']),
  :root[data-ag-theme='1'][data-ag-dot-rail='1'] [data-conversation-scroll] button[data-index][class*='_mark']::before,
  .ag-theme-settings-reset,
  .ag-theme-switch,
  .ag-theme-switch-thumb {
    transition: none;
  }
}
`;

    function readStoredPrefs() {
      if (typeof window === 'undefined' || !window.localStorage) {
        return { ...DEFAULT_PREFS };
      }
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return { ...DEFAULT_PREFS };
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_PREFS };
        return {
          cleanBrand: typeof parsed.cleanBrand === 'boolean' ? parsed.cleanBrand : DEFAULT_PREFS.cleanBrand,
          framedCanvas: typeof parsed.framedCanvas === 'boolean' ? parsed.framedCanvas : DEFAULT_PREFS.framedCanvas,
          dotRail: typeof parsed.dotRail === 'boolean' ? parsed.dotRail : DEFAULT_PREFS.dotRail,
          monoSend: typeof parsed.monoSend === 'boolean' ? parsed.monoSend : DEFAULT_PREFS.monoSend,
        };
      } catch {
        return { ...DEFAULT_PREFS };
      }
    }

    function writeStoredPrefs(prefs) {
      if (typeof window === 'undefined' || !window.localStorage) return;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } catch {
        // Storage quota or privacy mode; live state still updates in memory.
      }
    }

    function createPrefsController() {
      let current = readStoredPrefs();
      const listeners = new Set();
      return {
        get() {
          return current;
        },
        set(patch) {
          const next = { ...current, ...patch };
          if (
            next.cleanBrand === current.cleanBrand
            && next.framedCanvas === current.framedCanvas
            && next.dotRail === current.dotRail
            && next.monoSend === current.monoSend
          ) {
            return;
          }
          current = next;
          writeStoredPrefs(current);
          for (const listener of listeners) listener(current);
        },
        reset() {
          this.set(DEFAULT_PREFS);
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
      };
    }

    function applyRootAttributes(prefs) {
      if (typeof document === 'undefined') return;
      const root = document.documentElement;
      root.setAttribute('data-ag-theme', '1');
      root.setAttribute('data-ag-clean-brand', prefs.cleanBrand ? '1' : '0');
      root.setAttribute('data-ag-framed', prefs.framedCanvas ? '1' : '0');
      root.setAttribute('data-ag-dot-rail', prefs.dotRail ? '1' : '0');
      root.setAttribute('data-ag-mono-send', prefs.monoSend ? '1' : '0');
    }

    function clearRootAttributes() {
      if (typeof document === 'undefined') return;
      const root = document.documentElement;
      root.removeAttribute('data-ag-theme');
      root.removeAttribute('data-ag-clean-brand');
      root.removeAttribute('data-ag-framed');
      root.removeAttribute('data-ag-dot-rail');
      root.removeAttribute('data-ag-mono-send');
    }

    /**
     * Sculpted arched "A" emblem geometry matching Antigravity's brand mark:
     * solid primary ink in the sidebar, pearl-silver gradient on the hero canvas.
     */
    const ARCH_PATH =
      'M32 6.5C36.6 6.5 40.3 10.2 43.7 18.6L55.4 48.2C57.1 52.5 55.6 56.5 51.9 56.5C48.7 56.5 46.7 54.1 45.1 50.6C42.1 44.2 37.8 39.2 32 39.2C26.2 39.2 21.9 44.2 18.9 50.6C17.3 54.1 15.3 56.5 12.1 56.5C8.4 56.5 6.9 52.5 8.6 48.2L20.3 18.6C23.7 10.2 27.4 6.5 32 6.5Z';

    function SidebarBrandMark({ size = 24 }) {
      const px = Math.max(16, Math.round(size * 0.84));
      return h(
        'svg',
        {
          viewBox: '0 0 64 64',
          width: px,
          height: px,
          fill: 'none',
          'aria-hidden': 'true',
          style: { display: 'block', flexShrink: 0 },
        },
        h('path', { d: ARCH_PATH, fill: 'currentColor' }),
      );
    }

    function SidebarBrandName() {
      return h('span', { className: 'ag-brand-wordmark' }, 'Antigravity');
    }

    function HeroBrandMark({ useTheme }) {
      const rawId = typeof useId === 'function' ? useId() : 'default';
      const safeId = String(rawId).replace(/[^a-zA-Z0-9_-]/g, '');
      const scheme = typeof useTheme === 'function'
        ? useTheme((snapshot) => snapshot?.active?.colorScheme ?? 'light')
        : 'light';
      const isDark = scheme === 'dark';
      const gradId = `ag-hero-mark-grad-${safeId}-${isDark ? 'dark' : 'light'}`;
      return h(
        'svg',
        {
          viewBox: '0 0 64 64',
          width: 62,
          height: 62,
          fill: 'none',
          'aria-hidden': 'true',
          style: { display: 'block' },
        },
        h(
          'defs',
          null,
          h(
            'linearGradient',
            { id: gradId, x1: '32', y1: '6', x2: '32', y2: '57', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0%', stopColor: isDark ? '#6f727d' : '#b7b9c0' }),
            h('stop', { offset: '58%', stopColor: isDark ? '#4a4d57' : '#d8dae0' }),
            h('stop', { offset: '100%', stopColor: isDark ? '#2d2f37' : '#eceef1' }),
          ),
        ),
        h('path', { d: ARCH_PATH, fill: `url(#${gradId})` }),
      );
    }

    function CleanHeroFrame({ children }) {
      return children ?? null;
    }

    function createSettingsRow(controller) {
      return function AntigravityThemeSettingsRow({ t }) {
        const [prefs, setPrefs] = useState(() => controller.get());
        useEffect(() => controller.subscribe(setPrefs), []);

        const items = [
          { key: 'cleanBrand', title: t('cleanBrandTitle'), desc: t('cleanBrandDesc') },
          { key: 'framedCanvas', title: t('framedCanvasTitle'), desc: t('framedCanvasDesc') },
          { key: 'dotRail', title: t('dotRailTitle'), desc: t('dotRailDesc') },
          { key: 'monoSend', title: t('monoSendTitle'), desc: t('monoSendDesc') },
        ];

        return h(
          'div',
          { className: 'ag-theme-settings' },
          h(
            'div',
            { className: 'ag-theme-settings-head' },
            h(
              'div',
              { className: 'ag-theme-settings-heading' },
              h('div', { className: 'ag-theme-settings-title' }, t('sectionTitle')),
              h('div', { className: 'ag-theme-settings-desc' }, t('sectionDesc')),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'ag-theme-settings-reset',
                onClick: () => { controller.reset(); },
              },
              t('resetLabel'),
            ),
          ),
          h(
            'div',
            { className: 'ag-theme-settings-list' },
            items.map((item) => {
              const checked = Boolean(prefs[item.key]);
              return h(
                'div',
                { key: item.key, className: 'ag-theme-settings-item' },
                h(
                  'div',
                  { className: 'ag-theme-settings-copy' },
                  h('span', { className: 'ag-theme-settings-item-title' }, item.title),
                  h('span', { className: 'ag-theme-settings-item-desc' }, item.desc),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    role: 'switch',
                    className: 'ag-theme-switch',
                    'aria-checked': checked,
                    'aria-label': item.title,
                    onClick: () => { controller.set({ [item.key]: !checked }); },
                  },
                  h('span', { className: 'ag-theme-switch-thumb', 'aria-hidden': 'true' }),
                ),
              );
            }),
          ),
        );
      };
    }

    function safeRegister(ctx, options, component) {
      try {
        return ctx.slots.register(options, component);
      } catch (err) {
        ctx.logger?.warn?.(`dsh-antigravity-theme: slot "${options.name}" registration skipped: ${String(err)}`);
        return () => {};
      }
    }

    return {
      name: 'antigravity-theme',
      inject: ['theme', 'slots', 'locale'],
      apply(ctx) {
        const controller = createPrefsController();

        // 1. Register localized copy for Settings -> General controls.
        ctx.effect(
          () => ctx.locale.register(LOCALE_NS, { en: LOCALE_EN, zh: LOCALE_ZH }),
          'antigravity-theme: locale dictionaries',
        );

        // 2. Apply official light/dark --dsw-* token override layer.
        ctx.effect(
          () => ctx.theme.overrideTokens(PACKAGE_ID, THEME_TOKENS),
          'antigravity-theme: token override layer',
        );

        // 3. Install scoped stylesheet and root feature flags, fully torn down on dispose.
        ctx.effect(() => {
          applyRootAttributes(controller.get());
          let styleEl = null;
          if (typeof document !== 'undefined' && document.head) {
            styleEl = document.createElement('style');
            styleEl.setAttribute(STYLE_ATTR, '');
            styleEl.textContent = THEME_CSS;
            document.head.append(styleEl);
          }
          const unsubPrefs = controller.subscribe((next) => {
            applyRootAttributes(next);
          });
          return () => {
            unsubPrefs();
            if (styleEl && styleEl.parentNode) styleEl.remove();
            clearRootAttributes();
          };
        }, 'antigravity-theme: stylesheet and root attributes');

        // 4. Shadow brand marks and home backdrop cleanly when Clean Brand is enabled.
        ctx.effect(() => {
          let brandDisposers = [];

          const mountBrandSlots = () => {
            if (brandDisposers.length > 0) return;
            brandDisposers = [
              ctx.slots.inject('conversation.hero.brand.mark', () =>
                safeRegister(ctx, { name: 'conversation.hero.brand.mark', priority: -10 }, HeroBrandMark)),
              ctx.slots.inject('conversation.hero.frame', () =>
                safeRegister(ctx, { name: 'conversation.hero.frame', id: 'pixel-whale', priority: -10 }, CleanHeroFrame)),
              ctx.slots.inject('sidebar.brand.mark', () =>
                safeRegister(ctx, { name: 'sidebar.brand.mark', priority: -10 }, SidebarBrandMark)),
              ctx.slots.inject('sidebar.brand.name', () =>
                safeRegister(ctx, { name: 'sidebar.brand.name', priority: -10 }, SidebarBrandName)),
            ];
          };

          const unmountBrandSlots = () => {
            for (const dispose of brandDisposers) {
              try {
                if (typeof dispose === 'function') dispose();
              } catch {
                // Ignore already-disposed slot entries during shutdown.
              }
            }
            brandDisposers = [];
          };

          if (controller.get().cleanBrand) mountBrandSlots();
          const unsub = controller.subscribe((next) => {
            if (next.cleanBrand) mountBrandSlots();
            else unmountBrandSlots();
          });

          return () => {
            unsub();
            unmountBrandSlots();
          };
        }, 'antigravity-theme: brand slot shadowing');

        // 5. Register live toggles into Settings -> General right under Appearance & Font size.
        const SettingsRow = createSettingsRow(controller);
        ctx.slots.inject('settings.general.item', () =>
          safeRegister(ctx, {
            name: 'settings.general.item',
            id: 'antigravity-theme-options',
            order: 12,
            locale: LOCALE_NS,
          }, SettingsRow));
      },
    };
  },
});
