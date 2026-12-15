# dsh-antigravity-theme

Google Antigravity inspired UI theme plugin for **DeepSeek Harness (DSH)** (`^0.3.0-rc.1`), crafted to align with Antigravity's desktop aesthetic across both **Light** and **Dark** modes.

## Visual Highlights

- **Antigravity Shell & Framed Workspace Canvas**: Neutral `#FAFAFA` (light) / `#131313` (dark) outer window shell and sidebar framing crisp rounded `#FFFFFF` / `#1B1B1D` conversation and right-side preview cards.
- **Left Sidebar**: Left-aligned soft neutral **New Session** button (`#EAEAEA` / `#232327`), compact `30px` project & session rows, distinct neutral active-session highlight pill (`#E4E4E8` / `#2C2C32`), muted section labels, and clean bottom Settings row.
- **Signature Double-Bezel Composer**: Two-tier nested top tray in the empty welcome state, refined outer cushion halo + hairline focus ring in active chat, borderless ghost `+` button, subtle permission/model triggers, and high-contrast monochrome ink send button (`#141416` light / `#F2F2F5` dark).
- **Clean Welcome Home & Brand Marks**: Sculpted pearl-silver arched Antigravity `A` mark centered above the hero title, crisp sidebar `A` mark, and clean pass-through slot shadowing that hides the default whale canvas without DOM hacks.
- **Floating User Bubbles & Dot Turn Rail**: Elevated pure-white user message cards (`#FFFFFF` / `#25252A`) with crisp hairline shadows, plus circular dot indicators along the left turn navigator rail.
- **Live Controls in Settings**: Toggle individual features (brand mark & clean home, framed canvas, dot turn rail, monochrome send button) at **Settings → General → Antigravity theme** with immediate effect and full cleanup on plugin disable.
- **Seamless Compatibility**: Works natively alongside `dsh-antigravity-preset` (Orchestrator dock, Swarm panel, and Steps pill/list).

## Installation (Local Directory)

1. Open DeepSeek Harness.
2. Go to **Plugins** (**插件**) → **Add plugin** (**添加插件**).
3. Select the `dsh-antigravity-theme` plugin directory (or extract the release `.zip` first).
4. Enable **Antigravity 主题 / Antigravity theme** and enjoy.

## Architecture & DSH Spec Compliance

- **Manifest (`package.json`)**: Declares `dsh.manifestVersion`, `dsh.bundle.patch`, `dsh.client`, `engines.dsh`, `./client`, `./locale/*.json`, and `./icon`.
- **Host entry (`index.js`)**: Zero hard dependencies (`inject = []`) with optional `webserver/index-inject` pre-paint canvas CSS (`#FAFAFA` / `#131313`).
- **Client entry (`client.js`)**: Registers through `window.__ModuleLoader__.load`, uses only `require('react')`, applies full light/dark `--dsw-*` tokens via `ctx.theme.overrideTokens`, shadows brand/hero slots at `priority: -10`, and tears down every resource cleanly via `ctx.effect` on unload.

## Verification

Run the automated contract & syntax test suite:

```bash
node --test test/theme-contract.test.mjs
```

## License

MIT
