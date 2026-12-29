# Antigravity 主题 (`dsh-antigravity-theme`)

> 语言切换：[简体中文](./README.md) · [English](./README.en.md)

<table>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-1-light-home.png" alt="Antigravity 主题浅色模式：侧栏展开的新会话首页与底部四边嵌套输入框" width="100%" />
      <br />
      <sub><b>浅色 · 新会话首页</b> · 250px 极简侧栏 + 四边嵌套输入框 + 厂商图标</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-2-dark-home.png" alt="Antigravity 主题深色模式：侧栏展开的新会话首页与底部四边嵌套输入框" width="100%" />
      <br />
      <sub><b>深色 · 新会话首页</b> · 深色画布、边框层次与四边嵌套输入框</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-3-light-collapsed.png" alt="Antigravity 主题浅色模式：侧栏折叠与顶部标题栏布局" width="100%" />
      <br />
      <sub><b>浅色 · 侧栏折叠</b> · 顶栏品牌标志固定对齐 + 纯净悬浮工作区画布</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-4-dark-collapsed.png" alt="Antigravity 主题深色模式：侧栏折叠与顶部标题栏布局" width="100%" />
      <br />
      <sub><b>深色 · 侧栏折叠</b> · 折叠图标轨与顶部标题栏布局</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-5-light-progress.png" alt="Antigravity 主题浅色模式：会话过程中的步骤卡片、思考状态与底部粘性输入区" width="100%" />
      <br />
      <sub><b>浅色 · 会话过程</b> · 步骤卡片 + 思考状态 + 底部粘性输入区</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-6-dark-progress.png" alt="Antigravity 主题深色模式：会话过程中的步骤卡片、思考状态与底部粘性输入区" width="100%" />
      <br />
      <sub><b>深色 · 会话过程</b> · 深色消息气泡与步骤卡片层次</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-7-light-answer.png" alt="Antigravity 主题浅色模式：Markdown 回答结果与底部状态栏" width="100%" />
      <br />
      <sub><b>浅色 · 回答结果</b> · Markdown 排版 + 行内代码 + 底部状态栏</sub>
    </td>
    <td width="50%" align="center" valign="top">
      <img src="https://raw.githubusercontent.com/DawnFz/dsh-antigravity-theme/main/assets/screenshot-8-dark-answer.png" alt="Antigravity 主题深色模式：Markdown 回答结果与底部状态栏" width="100%" />
      <br />
      <sub><b>深色 · 回答结果</b> · 深色代码高亮与底部状态统计</sub>
    </td>
  </tr>
</table>

为 [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) 打造的 **Google Antigravity 风格界面主题插件**（当前版本 `v1.1.2`，需 DSH `^0.4.0-rc.1`），完整适配浅色与深色模式。

本插件以零外部运行时依赖、纯 ESM 方式接入 DSH 的官方 `--dsw-*` Token 层、客户端 UI 槽位与宿主 Web 资源路由，在保持 DSH 原生交互与无障碍能力不变的前提下，重塑窗口外壳、顶栏会话标题、侧栏宽度记忆、底部嵌套输入框、34 组模型厂商矢量图标、离线字体与 Markdown 阅读排版，并在禁用或卸载时完整清理所有样式与运行时挂载。

---

## 核心特性

- **极简双色外壳与悬浮圆角画布**：采用 `#FAFAFA`（浅色）/ `#131313`（深色）窗口外壳与侧栏承载 `#FFFFFF` / `#1B1B1D` 圆角主对话卡片与右侧预览卡片；同时在宿主首屏预绘阶段同步浅色、深色与跟随系统三态背景色，避免启动闪白。
- **顶部标题栏会话标题与悬停视图标签**：将会话标题、内联视图页签（对话 / 轨迹 / 上下文 / 编队）与右上角操作栏收纳进顶部 `40px` 外壳栏；视图标签静默隐藏，悬停、聚焦、展开下拉或处于非默认视图时平滑浮现，并配备独立的向下轻箭头视图切换图标与深炭灰（`#3F3F46` / `#D4D4D8`）拱形 `A` 标志；支持一键隐藏 Windows 端左上角「应用 / 编辑」菜单栏。
- **250px 侧栏下限与折叠宽度记忆**：在不修改 DSH 核心安装包的前提下，将侧栏默认宽度与最小拖拽宽度从 `280 / 264px` 调整为 `250px`（范围 `250–420px`），折叠再展开或重启后自动恢复上次展开宽度，并修正从 `250–263px` 向外拖拽时的指针偏移基准。
- **Antigravity 输入框、精简图片附件条与 34 组官方厂商图标**：
  - 欢迎页居中展示拱形 `A` 标志并将输入框底部居中，采用同心四边嵌套灰框；默认卡片高度与 `18px` 圆角贴合桌面端紧凑比例。
  - **模型选择置左、权限选择置右**，模型下拉菜单自动左对齐触发按钮；根据原生选择器的服务商与模型标识，在标签外层显示图标，保留第三方插件提供的模型名、倍率和徽标。按模型 ID 和目录名称匹配 34 组主流 AI 厂商矢量图标（DeepSeek、OpenAI/GPT/Codex、Claude、Gemini/Gemma、Qwen、GLM、Kimi、MiniMax、Grok、Meta/Llama、Doubao/Seed、Mistral、StepFun、Cohere、Baidu/Ernie、Tencent/Hunyuan、Microsoft/Phi、NVIDIA/Nemotron、Perplexity、Xiaomi MiMo 等）。
  - 图片附件预览条采用紧凑 `36×36px` 圆角缩略图、顶部微浮圆形删除按钮与底部内缩 `1px` 分隔线。
  - 发送按钮采用黑白高对比圆形、圆润紧凑上箭头与浅灰禁用态；会话运行时停止按钮自动切换为浅灰圆底 + 整数像素 `10×10px` 珊瑚红圆角方块。
- **反重力悬浮运行动效、内置离线字体与 Markdown 排版**：
  - 运行状态将默认小鲸鱼替换为反重力轻浮拱形 `A` 与中性石墨/银灰扫光（支持 `prefers-reduced-motion` 自动静止）。
  - 内置开源 SIL OFL 1.1 **Inter Variable** 与 **JetBrains Mono Variable**（常规与斜体）字体，由宿主匿名 `WebResourceRoute` 本地离线提供，仅覆盖默认字体栈，不覆盖用户在「设置 → 字体」中的手动自定义。
  - 优化对话正文标题层级、柔灰行内代码胶囊、引用块、表格与保持顶栏吸顶的代码块样式；用户消息采用悬浮白底气泡卡片，左侧轮次导航条渲染为极简竖向圆点。
- **输入框节日飘雪**：主会话输入框上方飘落细雪，薄雪沿外框顶边铺开，两端随圆角收尖。右上角和左下角点缀冰霜，浅色与深色模式分别配色。
- **实时外观与会话动效设置**：可在「插件 → Antigravity 主题」详情页或「设置 → 通用 → Antigravity 主题外观」同步调整 12 项外观与布局开关，以及输入框节日飘雪、平滑光标和本地消息轻盈入场（实验性）。支持一键恢复默认，与 `dsh-antigravity-preset` 的步骤卡片、Orchestrator 停靠栏及 Swarm 面板协调。

---

## 系统架构

```mermaid
flowchart LR
  subgraph Host["DSH Host 平面 (index.js)"]
    Prepaint["webserver/index-inject<br/>浅/深/系统三态首屏防闪白"]
    Fonts["WebResourceRoute (anonymous)<br/>/dsh-antigravity-theme/fonts/*"]
  end

  subgraph Client["DSH Web 客户端 (client.js)"]
    Tokens["ctx.theme.overrideTokens<br/>全量 light/dark --dsw-* Token"]
    Skin["作用域 CSS + @font-face<br/>外壳 / 顶栏 / 输入框 / 模型菜单 / Markdown / 动效"]
    Sprite["IconSpriteController<br/>可逆侧栏与工具栏图标替换"]
    Slots["官方 UI 槽位挂载<br/>品牌标志 / 模型目录样式 / 双端设置行"]
    Sidebar["SidebarWidthPolicy<br/>250px 下限 / 折叠记忆 / 同步轨道变量"]
  end

  Host -->|预绘背景 & 离线字体| Skin
  Slots -->|实时开关同步| Skin
  Slots -->|实时开关同步| Sprite
  Slots -->|实时开关同步| Sidebar
  Tokens --> Client
```

---

## 实时自定义开关

以下 12 项外观与布局开关默认全部开启，可在 **「插件 → Antigravity 主题」** 详情页或 **「设置 → 通用 → Antigravity 主题外观」** 实时切换。「会话动效」分组提供一个总开关，另有三个开关分别控制本地消息入场、输入框平滑光标和输入框节日飘雪。

| 开关项 | 说明 |
| --- | --- |
| Antigravity 标志、纯净欢迎页与运行动效 | 显示顶栏/侧栏/欢迎页拱形 `A` 标志、隐藏欢迎页背景图形，并将运行态指示替换为悬浮 `A` 银灰扫光 |
| 悬浮圆角工作区画布 | 在 `#FAFAFA` / `#131313` 外壳内以圆角卡片形式承载主对话区与右侧预览区 |
| 顶部标题栏会话标题 | 将会话标题、悬停显现的视图标签与右上角操作融入顶部 `40px` 外壳栏 |
| 隐藏 Windows 顶栏「应用 / 编辑」菜单 | 隐藏 Windows 桌面端左上角「应用」「编辑」菜单栏，关闭后立即恢复 |
| 250px 侧栏下限与折叠宽度记忆 | 将侧栏默认与最小拖拽宽度调整为 `250px`，折叠再展开或重启后恢复上次展开宽度 |
| Antigravity 输入框布局 | 模型置左、权限置右、精简 `36×36px` 图片附件条与分隔线、新会话页底部四边嵌套灰框 |
| 模型厂商图标 | 在原生模型按钮、菜单当前值和选项行显示厂商图标。若其他插件也提供图标，可单独关闭此项 |
| Antigravity 侧边栏与工具栏图标 | 可逆替换新建会话、插件网格、文件夹、视图下拉切换、侧栏折叠与设置等图标 |
| Antigravity 离线字体（Inter & JetBrains Mono） | 使用内置离线 SIL OFL 字体作为默认界面与代码字体，保留用户自定义字体设置 |
| Antigravity 风格 Markdown 排版 | 优化正文标题间距、柔灰行内代码胶囊、引用块、表格与代码块边框质感 |
| 圆点式对话导航轨 | 将左侧轮次导航条样式化为极简竖向圆点 |
| Antigravity 发送与红色停止按钮 | 黑白极简发送键、圆润紧凑箭头、浅灰禁用态以及运行时的浅灰圆底珊瑚红停止键 |

### 会话动效

| 开关项 | 默认值 | 说明 |
| --- | --- | --- |
| 启用会话动效 | 开启 | 跟随系统的「减弱动态效果」设置，关闭后暂停消息入场与平滑光标，并隐藏飘雪、积雪和冰霜 |
| 本地消息轻盈入场（实验性） | 开启 | 主会话里，本机新发的文本气泡首次可见时，在 `320ms` 内上浮 `24px`，轻微放大并淡入。消息排队时保持静止。自动发送时等上一轮折叠结束、气泡进入可见区域再播放；从队列插话时在气泡首次出现时播放。消息确认时延续同一次动画 |
| 输入框平滑光标 | 开启 | 打字、输入法组词、方向键和换行都采用 `140ms` 滑动。连续输入时从当前位置转向新目标。输入框为空、拖选文字或定位不可靠时使用原生光标 |
| 输入框节日飘雪 | 开启 | 雪沿随输入框宽度调整，保留完整的外框顶边。输入框上方有停靠卡片或提示条时，只保留边角冰霜 |

升级时保留已保存的开关状态。平滑光标和节日飘雪在没有对应偏好时默认开启，选择「恢复默认」也会开启这两项。开启系统减弱动效、隐藏页面或卸载主题时，会话动效停止。手动翻阅聊天记录时，气泡不会补播入场动画。

---

## 250px 侧栏下限与折叠记忆机制

DSH 内置布局模块将侧栏默认宽度与硬下限设为 `280px` / `264px`，且折叠时写入 `0`、再次展开时复位为 `280px`。本主题在客户端通过轻量级运行时策略无侵入地增强该行为：

- **零强依赖挂载**：不将 `layout` 写入插件硬依赖，通过 `ctx.slots.entries('root')` 与 `ctx.slots.subscribe('root', ...)` 弹性挂载共享布局 store 实例。
- **首启平滑迁移**：首次启用时，将缺失、`0`、`264`、`280` 自动迁移为 `250px`；若用户原本已手动拖宽至其他数值（如 `340px`），则保留原宽度。
- **同步视觉轨道与精准指针补偿**：当宽度处于 `250–263px` 区间时，在 store 订阅回调中同步发布 `--ag-sidebar-tight-width` 与 `--ag-sidebar-tight-tracks` CSS 变量（含右栏打开时的轨道几何，零 `MutationObserver` 延迟），仅对 `[data-side='sidebar']` 拖拽手柄应用指针起始偏移补偿；窄屏抽屉模式（`< 1024px`）沿用宿主原生行为。
- **可逆清理**：在设置中关闭该开关或禁用/卸载插件后，立即还原原始 `setSidebar` / `toggleSidebar` 引用并清除全部自定义属性与 CSS 变量。

---

## 安装指南

### 方式一：通过 npm / 插件市场安装（推荐）

```powershell
dsh plugin add dsh-antigravity-theme
```

或在 DSH 客户端左侧 **插件市场 → 主题** 分区搜索 `dsh-antigravity-theme` 一键安装并启用。

> [!TIP]
> 新版本刚发布到 npm 24 小时内，如需立即拉取指定版本可执行 `dsh plugin add dsh-antigravity-theme@1.1.2`。

### 方式二：通过源码目录安装

1. 克隆本仓库或解压发布的安装包至本地目录（确保目录根下直接包含 `package.json`）：
   ```powershell
   git clone https://github.com/DawnFz/dsh-antigravity-theme.git
   ```
2. 在 DeepSeek Harness 客户端打开 **插件** → 选择 **添加插件** 并指向上述目录。
3. 启用 **Antigravity 主题** 后刷新或重启 DSH Desktop 即可生效（离线字体路由需重启宿主加载）。

---

## 仓库目录结构

```text
dsh-antigravity-theme/
├── package.json                  # DSH bundle/client 清单、exports 与 npm 发布配置
├── cordis.patch.yml              # Cordis 插件挂载补丁
├── index.js                      # Host 入口：三态首屏防闪白预绘与匿名离线字体路由
├── client.js                     # Web 客户端：Token 覆盖、皮肤 CSS、34 厂商图标、侧栏策略与双端设置
├── icon.svg                      # 36×36 透明底 SVG 插件图标
├── locale/                       # 插件管理器展示元信息 (`en.json`, `zh.json`)
├── fonts/                        # 自托管离线 SIL OFL 字体 (`InterVariable` / `JetBrainsMonoVariable` / `OFL.txt`)
├── docs/                         # 插件详情页双色矢量预览 (`DETAIL.md`, `DETAIL.zh.md`, `preview.svg`)
├── assets/                       # 插件市场展示高清截图（仅源码仓）
├── screenshots.json              # 插件市场截图清单（仅源码仓）
├── test/                         # 自动化契约与回归测试（仅源码仓，35 项）
│   ├── theme-contract.test.mjs   # 清单、主题、右侧栏页签、槽位清理、消息入场、光标滑动和输入框飘雪测试（29 项）
│   └── sidebar-width.test.mjs    # 250px 侧栏迁移、夹紧、折叠记忆、指针补偿与卸载测试（6 项）
└── README.md / README.en.md / CHANGELOG.md / THIRD_PARTY_NOTICES.md / LICENSE
```

---

## 开发与测试

零构建工具链、零外部运行时依赖，直接通过 Node.js 原生测试运行器执行全部 **35 项自动化契约与回归测试**：

```powershell
# 1. JS 语法与 JSON 校验
node --check index.js
node --check client.js
node -e "for (const f of ['package.json','locale/en.json','locale/zh.json','screenshots.json']) JSON.parse(require('fs').readFileSync(f,'utf8')); console.log('JSON OK')"

# 2. 运行全部 35 项测试
npm test
```

---

## 第三方许可与致谢

本插件内置的离线可变字体（Inter、JetBrains Mono，SIL OFL 1.1）与模型厂商矢量图标（派生自 `@lobehub/icons`，MIT）均保留各自原有许可协议与商标权属，详见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。

---

## 开源协议

基于 [MIT License](./LICENSE) 开源。
