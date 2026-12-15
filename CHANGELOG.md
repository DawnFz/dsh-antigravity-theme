# 更新日志 / Changelog

All notable changes to `dsh-antigravity-theme` are documented in this file.

## [1.0.6] - 2026-12-15

### Added
- **插件市场预览图与双语文档体系（`assets/` / `screenshots.json` / `README.md` / `README.en.md` / `CHANGELOG.md`）**：新增侧栏展开态与折叠态高清展示截图及 `screenshots.json`，补齐中英文 README、系统架构图、12 项设置开关说明与变更日志，并在 `package.json` 声明 `repository` / `homepage` / `bugs` / `publishConfig` 以适配 npm 发布与插件市场收录。

### Fixed
- **消除图片附件删除按钮悬停抖动（`client.js` / `test/theme-contract.test.mjs`）**：移除 `16×16px` 圆形删除钮悬停时的 `transform: scale(...)` 缩放，改为像素锁定的背景色、字色与阴影过渡，避免悬停时出现 1px 亚像素跳动。
- **清理源码与测试注释**：统一整理 `client.js`、`THIRD_PARTY_NOTICES.md` 与契约测试的说明文案。

## [1.0.5] - 2026-12-15

### Added
- **插件详情页双端同步配置面板（`client.js` / `package.json`）**：将设置面板同步挂载至 DSH 官方 `plugins.bundle.config` 槽位，可在「插件 → Antigravity 主题」详情页与「设置 → 通用」双向实时切换全部 12 项开关。
- **精简图片附件删除按钮与顶栏视图下拉箭头（`client.js`）**：将附件右上角删除按钮替换为 `16×16px` 纯白微浮圆球与纤细十字矢量图标，并扩充附件轨内边距消除顶部阴影裁切；顶栏左侧「更多视图」按钮改用独立的向下轻箭头，与右侧会话菜单竖向 `⋮` 清晰区分。

## [1.0.4] - 2026-12-15

### Added
- **250px 侧栏下限与折叠宽度记忆（`client.js` / `test/sidebar-width.test.mjs`）**：通过 `ctx.slots.entries('root')` 弹性接管共享布局 store，将侧栏默认与最小宽度调整为 `250px`（`250–420px`），折叠再展开或重启后恢复上次展开宽度；在 store 订阅中同步写入轨道变量（零 `MutationObserver` 延迟），仅对侧栏拖拽手柄应用指针补偿，并接入独立设置开关。
- **运行态珊瑚红停止按钮、圆润发送箭头与紧凑图片附件条（`client.js`）**：停止键采用浅灰圆底 + 整数像素 `10×10px` 珊瑚红圆角方块；发送键采用圆润紧凑上箭头与高区分度浅灰禁用态；输入框卡片校准为 `82px` 默认高度与 `18px` 圆角（欢迎页外框同心 `22px`）；附件缩略图精简为 `36×36px` 并增加底部内缩 `1px` 分隔线。

### Fixed
- **修复对话消息操作栏悬浮提示白底白字（`client.js`）**：用户气泡规则补充 `:not([role='tooltip'])`，避免命中 `[data-chat-flow]` 内的 `Tooltip._bubble`。
- **校准左上角拱形 `A` 标志色值（`client.js`）**：展开态与折叠态统一调整为深炭灰 `#3F3F46`（深色模式 `#D4D4D8`）。

## [1.0.3] - 2026-12-15

### Added
- **34 组官方模型厂商矢量图标（`client.js`）**：通过官方 `conversation.input.model.label` 槽位按模型 ID/名称自动渲染厂商矢量标志，并利用 `React.useId()` 隔离渐变 ID。
- **自托管离线 SIL OFL 字体路由（`index.js` / `fonts/` / `THIRD_PARTY_NOTICES.md`）**：内置 `InterVariable` 与 `JetBrainsMonoVariable`（常规与斜体），通过宿主匿名 `WebResourceRoute` 离线提供，仅覆盖默认字体栈而不影响用户手动字体配置。
- **反重力悬浮运行动效、Markdown 排版与 Windows 顶栏菜单隐藏开关（`client.js`）**：运行时采用悬浮拱形 `A` 与石墨/银灰扫光，优化对话 Markdown 标题/行内代码/引用块/表格样式，并新增一键隐藏 Windows 端「应用 / 编辑」菜单栏开关。

## [1.0.2] - 2026-12-15

### Fixed
- **修复 Windows 桌面端折叠侧栏后左上角按钮点击失效（`client.js`）**：移除 `.centerCol` 顶栏的 `-webkit-app-region: drag`，改由 `margin-inline-start` 让出左上角控件区并降低顶栏层级。

### Added
- **Windows 顶栏左上角拱形 `A` 标志与悬停显现视图标签（`client.js`）**：展开/折叠态保持 `A` 与折叠按钮水平不动，并将视图标签收纳至 `40px` 顶部标题栏，静默隐藏、悬停/聚焦显现。

## [1.0.1] - 2026-12-15

### Added
- **四边嵌套底部欢迎输入框与工具栏重排（`client.js`）**：实现新会话页底部居中四边灰框、模型选择置左（左对齐菜单）与权限选择置右、可逆 Antigravity 图标雪碧图替换，并隔离展开态侧栏选择器避免污染折叠图标轨。

## [1.0.0] - 2026-12-15

### Added
- 首个版本：浅色（`#FAFAFA` / `#FFFFFF`）与深色（`#131313` / `#1B1B1D`）双色 `--dsw-*` Token 覆盖、悬浮圆角工作区画布、黑白高对比发送键、悬浮白底用户气泡、圆点轮次导航轨、拱形 `A` 品牌槽位与设置开关面板。
