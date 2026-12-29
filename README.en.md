# Antigravity theme (`dsh-antigravity-theme`)

> Language: [简体中文](./README.md) · [English](./README.en.md)

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-1-light-home.png" alt="Antigravity theme in light mode: expanded sidebar on the new-session home with the four-sided nested composer" width="100%" />
      <br />
      <sub><b>Light · New session home</b> · 250px Minimal Chrome + Nested Composer + Vendor Marks</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-2-dark-home.png" alt="Antigravity theme in dark mode: expanded sidebar on the new-session home with the four-sided nested composer" width="100%" />
      <br />
      <sub><b>Dark · New session home</b> · Deep Canvas + Clear Borders + Nested Composer</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-3-light-collapsed.png" alt="Antigravity theme in light mode: collapsed sidebar and top titlebar header layout" width="100%" />
      <br />
      <sub><b>Light · Collapsed sidebar</b> · Fixed Top-Left Arch Mark + Framed Workspace Canvas</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-4-dark-collapsed.png" alt="Antigravity theme in dark mode: collapsed sidebar and top titlebar header layout" width="100%" />
      <br />
      <sub><b>Dark · Collapsed sidebar</b> · Collapsed Icon Rail + Top Titlebar Header</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-5-light-progress.png" alt="Antigravity theme in light mode: step cards, thinking state and sticky composer during a conversation" width="100%" />
      <br />
      <sub><b>Light · Conversation in progress</b> · Step Cards + Thinking State + Sticky Composer</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-6-dark-progress.png" alt="Antigravity theme in dark mode: step cards, thinking state and sticky composer during a conversation" width="100%" />
      <br />
      <sub><b>Dark · Conversation in progress</b> · Dark Bubbles + Step-Card Hierarchy</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-7-light-answer.png" alt="Antigravity theme in light mode: Markdown answer with inline code and the bottom status dock" width="100%" />
      <br />
      <sub><b>Light · Final answer</b> · Markdown Typography + Inline Code + Bottom Status Dock</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-8-dark-answer.png" alt="Antigravity theme in dark mode: Markdown answer with inline code and the bottom status dock" width="100%" />
      <br />
      <sub><b>Dark · Final answer</b> · Dark Code Highlighting + Status Statistics</sub>
    </td>
  </tr>
</table>

**Google Antigravity inspired UI theme plugin** for [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) (`v1.1.2`, requires DSH `^0.4.0-rc.1`), crafted for both **Light** and **Dark** modes.

Built with zero runtime dependencies and pure ESM, this plugin integrates with DSH's `--dsw-*` token runtime, official client UI slots, and host `WebResourceRoute` carrier to bring Antigravity's desktop chrome, top titlebar header, 250px sidebar width memory, nested composer, 34 model vendor SVG marks, offline SIL OFL fonts, and Markdown reading typography to DSH — tearing down cleanly with zero residue when disabled or uninstalled.

---

## Highlights

- **Minimal Light/Dark Shell & Framed Rounded Canvas**: Neutral `#FAFAFA` (light) / `#131313` (dark) outer window chrome and sidebar framing `#FFFFFF` / `#1B1B1D` rounded conversation and right preview cards, paired with light/dark/system-aware host pre-paint styles to prevent startup white flashes.
- **Top Titlebar Session Header & Hover-Reveal View Tabs**: Lifts the session title, inline view tabs (Conversation / Trajectory / Context / Team), and trailing actions into the 40px top shell bar. View tabs stay hidden at rest and fade in smoothly on hover, focus, open overflow menu, or non-default views with a dedicated downward chevron switcher; seats the charcoal `#3F3F46` (dark `#D4D4D8`) arched `A` mark at top-left on Windows and optionally hides the Windows `Application / Edit` caption menu bar.
- **250px Sidebar Min Width & Collapse Memory**: Lowers DSH's default and minimum sidebar drag floor from `280 / 264px` to `250px` (`250–420px` range) without touching core files, restores the last expanded width across collapse/expand and reloads, and calibrates outward drag pointer offsets from `250–263px`.
- **Antigravity Composer, Compact Attachment Strip & 34 Official Vendor Icons**:
  - Centers the pearl-silver arched `A` mark on empty welcome sessions with a bottom-docked concentric four-sided grey tray around the `18px`-radius composer card.
  - Places **Model selection on the left** (with left-aligned popup menu) and **Permission mode on the right**, rendering 34 official vendor SVG marks (DeepSeek, OpenAI/GPT/Codex, Claude, Gemini/Gemma, Qwen, GLM, Kimi, MiniMax, Grok, Meta/Llama, Doubao/Seed, Mistral, StepFun, Cohere, Baidu/Ernie, Tencent/Hunyuan, Microsoft/Phi, NVIDIA/Nemotron, Perplexity, Xiaomi MiMo, and more) on the native model selector. Matching uses the provider and model IDs from the catalog. Other plugins keep control of their labels, rates and badges.
  - Styles composer image previews as compact `36×36px` rounded thumbnails with a floating circular remove pill and an inset `1px` hairline divider above the draft editor.
  - Monochrome high-contrast send button with a compact soft-curved upward arrow and clear light-gray disabled tint; switches to a soft gray circle with a crisp pixel-snapped `10×10px` coral-red stop square during active runs.
- **Floating Arch Running Motion, Offline Fonts & Antigravity Markdown**:
  - Replaces the default running whale animation with a levitating arched `A` and neutral graphite/silver shimmer (honoring `prefers-reduced-motion`).
  - Bundles self-hosted SIL OFL 1.1 **Inter Variable** and **JetBrains Mono Variable** (regular & italic) served locally over an anonymous DSH `WebResourceRoute`, overriding only default font stacks while respecting custom choices in Settings → Fonts.
  - Refines chat headings, soft inline-code pills, callout blockquotes, tables, and sticky-safe code blocks; renders user messages as floating elevated cards and styles the turn navigator as minimalist circular dots.
- **Festive composer snow**: Snow drifts above the main composer and settles along its outer rim, tapering at the corners. Frost accents the upper-right and lower-left corners, with separate colors for light and dark modes.
- **Live Appearance & Conversation Motion Settings**. The 12 appearance and layout switches, festive composer snow, smooth composer caret and experimental local message arrival settings stay synchronized between **Plugins → Antigravity theme** and **Settings → General → Antigravity theme**, with one-click reset and compatibility with `dsh-antigravity-preset` Steps cards, Orchestrator dock and Swarm panel.

---

## Architecture

```mermaid
flowchart LR
  subgraph Host["DSH Host Plane (index.js)"]
    Prepaint["webserver/index-inject<br/>Light / Dark / System Boot CSS"]
    Fonts["WebResourceRoute (anonymous)<br/>/dsh-antigravity-theme/fonts/*"]
  end

  subgraph Client["DSH Web Client (client.js)"]
    Tokens["ctx.theme.overrideTokens<br/>Full Light/Dark --dsw-* Tokens"]
    Skin["Scoped CSS + @font-face<br/>Shell / Header / Composer / Model Menu / Markdown / Motion"]
    Sprite["IconSpriteController<br/>Reversible Sidebar & Toolbar Glyphs"]
    Slots["Official UI Slots<br/>Brand Marks / Catalog Styles / Dual Settings"]
    Sidebar["SidebarWidthPolicy<br/>250px Floor / Collapse Memory / Sync Tracks"]
  end

  Host -->|Pre-paint & Offline Fonts| Skin
  Slots -->|Live Toggle Sync| Skin
  Slots -->|Live Toggle Sync| Sprite
  Slots -->|Live Toggle Sync| Sidebar
  Tokens --> Client
```

---

## Live Customization Toggles

The 12 appearance and layout switches below default to `true`. The Conversation motion group adds a master switch and separate controls for local message arrival, the smooth composer caret and festive composer snow. Both **Plugins → Antigravity theme** and **Settings → General → Antigravity theme** share the same preferences, persisted in browser local storage.

| Toggle | Description |
| --- | --- |
| Antigravity mark, welcome canvas & running motion | Show the arched `A` mark, hide the welcome backdrop, and replace the running indicator with a floating arch shimmer |
| Floating workspace canvas frame | Frame conversation and right preview panes as rounded cards inside the `#FAFAFA` / `#131313` shell |
| Top titlebar session header | Lift the session title, hover-reveal view tabs, and trailing actions into the 40px top shell bar |
| Hide Windows App / Edit menu | Hide the top-left Application and Edit caption menu buttons on Windows desktop |
| 250px sidebar min width & collapse memory | Lower default and minimum sidebar width to `250px` and restore last expanded width after collapse or reload |
| Antigravity composer layout | Left model picker, right permission picker, compact `36×36px` image strip with divider, and welcome four-sided tray |
| Model vendor icons | Show vendor icons on the native trigger, current menu value and model rows. Turn this off separately if another plugin also supplies icons |
| Antigravity sidebar & toolbar icons | Reversibly swap sidebar and toolbar glyphs (+, plugins grid, folders, view chevron, sidebar toggle, settings) |
| Antigravity offline fonts (Inter & JetBrains Mono) | Apply bundled SIL OFL Inter & JetBrains Mono as default UI/code fonts without overriding Settings → Fonts |
| Antigravity Markdown typography | Refine chat headings, inline-code pills, blockquotes, tables, and code block borders |
| Circular dot turn navigator | Style the left turn rail as minimalist dots |
| Antigravity send & red stop controls | Monochrome send button with compact rounded arrow, clear disabled tint, and coral-red stop square while running |

### Conversation motion

| Control | Default | Behavior |
| --- | --- | --- |
| Enable conversation motion | On | Honors system reduced-motion settings; disables message and caret motion and hides the snow and frost when switched off |
| Local message arrival (Experimental) | On | New local text bubbles in the main conversation rise `24px`, scale up slightly and fade in over `320ms`. Queued messages stay still. On automatic delivery, the entrance waits for the previous turn to finish folding and the bubble to settle in view. A message steered from the queue animates on first appearance. Confirmation continues the same animation without replaying it |
| Smooth composer caret | On | Typing, IME composition, arrow keys and line changes use a `140ms` glide. Each keystroke redirects the caret from its current position. An empty composer, drag selections and uncertain positions use the native caret |
| Festive composer snow | On | The snow follows the width of the composer without covering its top border. When a card or notice appears above the composer, only the frosted corners remain |

Upgrades keep your saved settings. The smooth caret and festive snow each default to on unless you have saved a different preference. Reset defaults turns both back on. System reduced motion, hiding the page or unloading the theme stops conversation motion. Reading earlier messages does not replay their entrance animations.

---

## 250px Sidebar Width & Collapse Memory

DSH's built-in layout module clamps the sidebar to `264–420px` with a `280px` default and resets to `280px` after collapse. This theme enhances it non-invasively at runtime:

- **No hard `layout` dependency**: Attaches dynamically through `ctx.slots.entries('root')` and `ctx.slots.subscribe('root', ...)`.
- **One-time migration**: Converts missing, `0`, `264`, or `280` initial values to `250px` while preserving wider user-configured widths.
- **Synchronous track sync & scoped handle offset**: Publishes `--ag-sidebar-tight-width` and `--ag-sidebar-tight-tracks` synchronously on store updates (including active rightbar geometry, with zero `MutationObserver` lag) and scopes drag offset compensation strictly to `[data-side='sidebar']`.
- **Full teardown**: Disabling the toggle or unloading the plugin restores original `setSidebar` / `toggleSidebar` action references and clears all custom attributes and CSS variables.

---

## Installation

### Option 1: Install via npm / Plugin Market (Recommended)

```powershell
dsh plugin add dsh-antigravity-theme
```

Or search `dsh-antigravity-theme` under the **Themes** tab in DSH Plugin Market and install with one click.

> [!TIP]
> To install a release published within the last 24 hours immediately, specify the version explicitly: `dsh plugin add dsh-antigravity-theme@1.1.2`.

### Option 2: Install from Source Directory

1. Clone this repository or extract a release archive to a local folder containing `package.json`:
   ```powershell
   git clone https://github.com/DawnFz/dsh-antigravity-theme.git
   ```
2. In DSH Desktop, open **Plugins** → **Add plugin** and select the directory.
3. Enable **Antigravity theme** and restart DSH Desktop so the host font resource route activates cleanly.

---

## Repository Structure

```text
dsh-antigravity-theme/
├── package.json                  # DSH bundle/client manifest, exports, and npm metadata
├── cordis.patch.yml              # Cordis plugin mount patch
├── index.js                      # Host entry: light/dark/system pre-paint & anonymous font route
├── client.js                     # Web client: tokens, CSS skin, 34 vendor icons, sidebar policy & settings
├── icon.svg                      # 36×36 transparent SVG plugin icon
├── locale/                       # Localized Plugin Manager metadata (`en.json`, `zh.json`)
├── fonts/                        # Self-hosted SIL OFL fonts (`InterVariable` / `JetBrainsMonoVariable` / `OFL.txt`)
├── docs/                         # Dual-mode vector detail preview (`DETAIL.md`, `DETAIL.zh.md`, `preview.svg`)
├── assets/                       # Storefront preview screenshots (GitHub repo only)
├── screenshots.json              # Storefront screenshot manifest (GitHub repo only)
├── test/                         # Automated contract & regression tests (GitHub repo only, 35 tests)
│   ├── theme-contract.test.mjs   # Manifest, theme, DockKit tabs, slot cleanup, message arrival, caret motion and composer snow (29 tests)
│   └── sidebar-width.test.mjs    # 250px migration, clamping, memory, drag offset & teardown checks (6 tests)
└── README.md / README.en.md / CHANGELOG.md / THIRD_PARTY_NOTICES.md / LICENSE
```

---

## Testing

Zero build step and zero runtime dependencies — run all **35 automated contract and regression tests** directly with Node.js:

```powershell
# 1. JS syntax & JSON validation
node --check index.js
node --check client.js
node -e "for (const f of ['package.json','locale/en.json','locale/zh.json','screenshots.json']) JSON.parse(require('fs').readFileSync(f,'utf8')); console.log('JSON OK')"

# 2. Run all 35 tests
npm test
```

---

## Third-Party Notices

Bundled offline variable fonts (Inter, JetBrains Mono — SIL OFL 1.1) and inline model vendor marks (derived from `@lobehub/icons` — MIT) retain their original licenses and trademark ownership. See [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).

---

## License

Released under the [MIT License](./LICENSE).
