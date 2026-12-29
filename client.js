window.__ModuleLoader__.load({
  id: 'dsh-antigravity-theme',
  factory(require) {
    const React = require('react');
    const { createElement: h, useEffect, useId, useLayoutEffect, useRef, useState } = React;

    const PACKAGE_ID = 'dsh-antigravity-theme';
    const LOCALE_NS = 'antigravity-theme';
    const STORAGE_KEY = 'dsh-antigravity-theme:prefs:v1';
    const SIDEBAR_WIDTH_STORAGE_KEY = 'dsh-antigravity-theme:sidebar-width:v1';
    const CORE_LAYOUT_WIDTHS_KEY = 'dsh.layout.widths';
    const SIDEBAR_MIN_WIDTH = 250;
    const SIDEBAR_MAX_WIDTH = 420;
    const SIDEBAR_DEFAULT_WIDTH = 250;
    const CORE_SIDEBAR_MIN_WIDTH = 264;
    const CORE_SIDEBAR_DEFAULT_WIDTH = 280;
    const CORE_NARROW_BREAKPOINT = 1024;
    const CORE_DRAWER_BREAKPOINT = 768;
    const CORE_CENTER_MIN = 400;
    const CORE_RIGHTBAR_MIN = 300;
    const CORE_RIGHTBAR_MAX_RATIO = 0.7;
    const CORE_RIGHTBAR_DEFAULT_RATIO = 0.45;
    const SIDEBAR_TIGHT_ATTR = 'data-ag-sidebar-tight';
    const TAB_OVERFLOW_ATTR = 'data-ag-tab-overflow';
    const STYLE_ATTR = 'data-dsh-antigravity-theme';
    const MESSAGE_ARRIVAL_DURATION_MS = 320;
    const MESSAGE_RISE_PX = 24;
    const MESSAGE_ID_CACHE_SIZE = 256;
    const SVG_NS = 'http://www.w3.org/2000/svg';

    const DEFAULT_PREFS = Object.freeze({
      cleanBrand: true,
      framedCanvas: true,
      topTitlebarHeader: true,
      hideWindowsMenu: true,
      compactSidebar: true,
      antigravityComposer: true,
      modelBrandIcons: true,
      antigravityIcons: true,
      antigravityFonts: true,
      antigravityMarkdown: true,
      dotRail: true,
      monoSend: true,
      motionEnabled: true,
      messageMotion: true,
      smoothCaret: true,
      holidaySnow: true,
    });

    const LOCALE_EN = Object.freeze({
      sectionTitle: 'Antigravity theme',
      sectionDesc: 'Fine-tune Google Antigravity interface elements without restarting.',
      cleanBrandTitle: 'Antigravity mark, welcome canvas & running motion',
      cleanBrandDesc: 'Show the arched Antigravity mark in the titlebar/sidebar/home, replace the running whale with a floating arch shimmer, and hide the whale backdrop.',
      framedCanvasTitle: 'Floating workspace canvas frame',
      framedCanvasDesc: 'Frame the conversation and preview panes as rounded cards inside the #FAFAFA / #131313 shell.',
      topTitlebarHeaderTitle: 'Top titlebar session header',
      topTitlebarHeaderDesc: 'Move the session title, hover-reveal view tabs, and right actions into the top shell bar above the workspace card.',
      hideWindowsMenuTitle: 'Hide Windows App / Edit menu',
      hideWindowsMenuDesc: 'Hide the top-left Application and Edit menu buttons on Windows desktop to match Antigravity minimal titlebar chrome.',
      compactSidebarTitle: '250px sidebar min width & collapse memory',
      compactSidebarDesc: 'Lower the sidebar default and drag minimum from 280/264px to 250px, and restore your last expanded width after collapse or reload.',
      antigravityComposerTitle: 'Antigravity composer layout',
      antigravityComposerDesc: 'Place model selection on the left and permission mode on the right, compact image attachment strips, and dock the welcome composer in a four-sided tray.',
      modelBrandIconsTitle: 'Model vendor icons',
      modelBrandIconsDesc: 'Show vendor icons in the native model button, current menu value and model list without replacing labels. Turn off if another plugin also adds icons.',
      antigravityIconsTitle: 'Antigravity sidebar & toolbar icons',
      antigravityIconsDesc: 'Replace default sidebar and toolbar glyphs (+, plugins grid, folders, view switcher, sidebar toggle, settings) with Antigravity-style icons.',
      antigravityFontsTitle: 'Antigravity offline fonts (Inter & JetBrains Mono)',
      antigravityFontsDesc: 'Use bundled SIL OFL Inter and JetBrains Mono as the default UI and code fonts while respecting custom choices in Settings > Fonts.',
      antigravityMarkdownTitle: 'Antigravity Markdown typography',
      antigravityMarkdownDesc: 'Refine chat headings, soft inline-code pills, callout blockquotes, tables, and code blocks to match Antigravity reading rhythm.',
      dotRailTitle: 'Circular dot turn navigator',
      dotRailDesc: 'Style the left turn rail as minimalist dots matching Antigravity.',
      monoSendTitle: 'Antigravity send & red stop controls',
      monoSendDesc: 'Use Antigravity monochrome send button with compact rounded arrow, clear disabled tint, and coral-red stop control during active runs.',
      motionTitle: 'Conversation motion',
      motionDesc: 'These effects pause when the system requests reduced motion.',
      motionEnabledTitle: 'Enable conversation motion',
      motionEnabledDesc: 'Use the effects below when system settings allow motion.',
      messageMotionTitle: 'Local message arrival (Experimental)',
      messageMotionDesc: 'New local text bubbles rise 24px and fade in over 320ms. Queued messages stay still until they appear in chat, whether sent automatically or steered from the queue. Each bubble animates once.',
      smoothCaretTitle: 'Smooth composer caret',
      smoothCaretDesc: 'The caret glides toward each new position over 140ms as you type, compose with an IME or move across lines. Uncertain positions use the native caret.',
      holidaySnowTitle: 'Festive composer snow',
      holidaySnowDesc: 'Add gentle snowfall and a snowy rim above the composer. When a card is docked above it, only the frosted corners remain.',
      resetLabel: 'Reset defaults',
    });

    const LOCALE_ZH = Object.freeze({
      sectionTitle: 'Antigravity 主题外观',
      sectionDesc: '实时微调仿 Google Antigravity 界面细节，无需重启即可生效。',
      cleanBrandTitle: 'Antigravity 标志、纯净欢迎页与运行动效',
      cleanBrandDesc: '显示拱形 A 标志、隐藏鲸鱼背景，并将运行时的蓝色小鲸鱼替换为反重力悬浮 A 银灰扫光动效。',
      framedCanvasTitle: '悬浮圆角工作区画布',
      framedCanvasDesc: '在 #FAFAFA / #131313 外壳内以圆角卡片形式承载主对话区与右侧预览区。',
      topTitlebarHeaderTitle: '顶部标题栏会话标题',
      topTitlebarHeaderDesc: '将会话标题、悬停显现的视图标签与右上角操作融入顶部外壳栏，主画布纯净呈现内容。',
      hideWindowsMenuTitle: '隐藏 Windows 顶栏「应用 / 编辑」菜单',
      hideWindowsMenuDesc: '隐藏桌面端左上角「应用」「编辑」菜单按钮，使顶栏与真实 Antigravity 一致极简（关闭后立即恢复）。',
      compactSidebarTitle: '250px 侧栏下限与折叠宽度记忆',
      compactSidebarDesc: '将侧边栏默认宽度与最小拖拽宽度从 280/264px 调整为 250px，折叠再展开或重启后自动恢复上次展开宽度。',
      antigravityComposerTitle: 'Antigravity 输入框布局',
      antigravityComposerDesc: '模型选择置左、权限选择置右，精简图片附件预览条并加分隔线，新会话页输入框采用四边嵌套灰框。',
      modelBrandIconsTitle: '模型厂商图标',
      modelBrandIconsDesc: '在原生模型按钮、菜单当前值和模型列表显示厂商图标，不替换标签。若其他插件也添加了图标，可关闭此项。',
      antigravityIconsTitle: 'Antigravity 侧边栏与工具栏图标',
      antigravityIconsDesc: '将新建会话（+）、插件网格、文件夹、视图切换、侧栏折叠与设置等图标替换为 Antigravity 风格。',
      antigravityFontsTitle: 'Antigravity 离线字体（Inter & JetBrains Mono）',
      antigravityFontsDesc: '使用内置开源离线 Inter 与 JetBrains Mono 作为默认界面与代码字体，保留你在「字体设置」中的手动自定义。',
      antigravityMarkdownTitle: 'Antigravity 风格 Markdown 排版',
      antigravityMarkdownDesc: '优化对话正文标题间距、柔灰行内代码胶囊、引用块、表格与代码块质感，贴近 Antigravity 阅读体验。',
      dotRailTitle: '圆点式对话导航轨',
      dotRailDesc: '将左侧轮次导航条渲染为 Antigravity 风格的极简竖向圆点。',
      monoSendTitle: 'Antigravity 发送与红色停止按钮',
      monoSendDesc: '输入框发送键采用黑白极简圆形与圆润紧凑箭头、浅灰禁用态，运行时切换为浅灰圆底珊瑚红停止键。',
      motionTitle: '会话动效',
      motionDesc: '系统启用「减弱动态效果」时，下方动效都会暂停。',
      motionEnabledTitle: '启用会话动效',
      motionEnabledDesc: '系统允许动态效果时启用下方项目。',
      messageMotionTitle: '本地消息轻盈入场（实验性）',
      messageMotionDesc: '本机新发的文本气泡在 320ms 内上浮 24px 并淡入。排队时保持静止，轮到发送或从队列插话时，气泡在聊天区首次出现才播放一次。',
      smoothCaretTitle: '输入框平滑光标',
      smoothCaretDesc: '打字、输入法组词和跨行移动时，光标用 140ms 平滑滑向新位置。连续输入时自然跟随，位置无法可靠测量时显示原生光标。',
      holidaySnowTitle: '输入框节日飘雪',
      holidaySnowDesc: '在输入框上方飘落细雪，顶沿覆上一层薄雪。上方有停靠卡片时，只保留边角冰霜。',
      resetLabel: '恢复默认',
    });

    /**
     * Ordered model-ID / display-name vendor matcher rules.
     * Narrow rules precede broad ones so distilled or namespaced models match
     * their true vendor cleanly.
     */
    const MODEL_BRAND_RULES = Object.freeze([
      [/sensenova/i, 'sensenova'],
      [/deepseek|(^|[^a-z0-9])ds[-_]/i, 'deepseek'],
      [/^(?!.*distill).*(claude|anthropic)/i, 'claude'],
      [/gpt|openai|chatgpt|(^|[^a-z0-9])o[1-9](-|$)|(^|[^a-z0-9])codex($|-)/i, 'openai'],
      [/nano-?banana/i, 'nanobanana'],
      [/gemma/i, 'gemma'],
      [/gemini|google/i, 'gemini'],
      [/glm|zhipu|chatglm|bigmodel/i, 'zai'],
      [/(^|[^a-z0-9])kimi($|[^a-z]|k\d)|moonshot|(^|[^a-z0-9])k3([._p-]?\d)?($|-)/i, 'kimi'],
      [/qwen|tongyi|dashscope|(^|[^a-z0-9])qwq($|[^a-z0-9])/i, 'qwen'],
      [/stepfun|(^|[^a-z0-9])step[-_\d]/i, 'stepfun'],
      [/minimax|hailuo|abab|(^|[:/])m[23]($|[._-])/i, 'minimax'],
      [/muse-(spark|ember|glimmer)|llama|(^|[^a-z0-9])meta($|[^a-z0-9])/i, 'meta'],
      [/mercury|inception/i, 'inception'],
      [/grok|(^|[^a-z0-9])xai($|[^a-z0-9])/i, 'grok'],
      [/doubao|seed|volc|bytedance/i, 'bytedance'],
      [/ernie|baidu/i, 'baidu'],
      [/hunyuan|tencent|(^|[^a-z0-9])hy(\d|-?mt)/i, 'tencent'],
      [/mistral|magistral|codestral|devstral|ministral|pixtral|voxtral|mixtral/i, 'mistral'],
      [/north|command-?[ar]|cohere/i, 'cohere'],
      [/phi-?\d|(^|[^a-z0-9])mai-?code|microsoft/i, 'microsoft'],
      [/(^|[^a-z0-9])nova(-|$)/i, 'nova'],
      [/mimo/i, 'xiaomimimo'],
      [/longcat/i, 'longcat'],
      [/sonar|perplexity/i, 'perplexity'],
      [/nemotron|nvidia/i, 'nvidia'],
      [/(^|[^a-z0-9])(ling[._-]?\d|bailing|ant-?ling)/i, 'ling'],
      [/(^|[^a-z0-9])solar($|[^a-z0-9])|upstage/i, 'upstage'],
      [/(^|[^a-z0-9])lfm\d?($|[^a-z0-9])/i, 'liquid'],
      [/^(?!.*(muse|codex)).*(^|[^a-z0-9])spark([._-]?x|\d|-(lite|pro|max|ultra|4|v\d)|$)/i, 'spark'],
      [/granite|(^|[^a-z0-9])ibm($|[^a-z0-9])/i, 'ibm'],
      [/openpangu|huawei|(^|[^a-z0-9])pangu($|[^a-z0-9])/i, 'huawei'],
      [/(^|[^a-z0-9])fugu($|[^a-z0-9])|sakana/i, 'sakana'],
      [/kat-?coder|kwaikat/i, 'kwaikat'],
    ]);

    /**
     * Official Lobe-Icons square vendor marks (derived from MIT-licensed
     * @lobehub/icons). All dark-invisible #000 fills are normalized to
     * currentColor. Each background is a separate SVG document; gradient ID
     * placeholders are replaced using React.useId().
     */
    const MODEL_BRAND_ICONS = Object.freeze({
      "deepseek": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z\" fill=\"#4D6BFE\"></path></g>"
      },
      "openai": {
        "vb": "0 -0.225 1.45 1.45",
        "body": "<g transform=\"translate(-0.2852 -2.0104) scale(0.002787)\"><g fill=\"currentColor\"><path d=\"M583.793,841.346c11.778,-44.127 0.356,-93.159 -34.264,-127.777c-34.616,-34.618 -83.65,-46.041 -127.777,-34.264c-32.329,-32.262 -80.503,-46.887 -127.794,-34.215c-47.289,12.672 -81.694,49.424 -93.563,93.526c-44.102,11.866 -80.854,46.274 -93.523,93.564c-12.673,47.289 1.952,95.462 34.214,127.791c-11.776,44.126 -0.354,93.16 34.264,127.777c34.618,34.62 83.651,46.041 127.779,34.264c32.329,32.263 80.503,46.888 127.79,34.215c47.289,-12.672 81.695,-49.425 93.564,-93.526c44.104,-11.865 80.857,-46.274 93.526,-93.563c12.672,-47.291 -1.952,-95.462 -34.216,-127.792Zm-179.693,-124.105c39.682,-22.943 91.303,-17.439 125.254,16.511c23.963,23.965 33.748,56.745 29.367,87.904l-111.77,-64.53c-4.415,-2.549 -9.855,-2.549 -14.27,0l-130.876,75.563l0,-50.806c0,-3.427 1.837,-6.63 4.803,-8.343l97.49,-56.297l0.002,-0.002Zm-41.659,113.397l60.638,35.01l0,70.02l-60.638,35.01l-60.639,-35.01l0,-70.02l60.639,-35.01Zm-138.015,-57.766c-0.029,-45.836 30.549,-87.793 76.926,-100.217c32.734,-8.773 66.015,-0.856 90.81,18.518l-111.768,64.53c-4.415,2.549 -7.134,7.261 -7.134,12.359l0,151.125l-44.001,-25.405c-2.967,-1.715 -4.824,-4.909 -4.824,-8.332l-0.009,-112.576l0,-0.002Zm-89.99,66.69c8.773,-32.735 32.268,-57.601 61.443,-69.386l0,129.056c0,5.099 2.719,9.81 7.134,12.359l130.877,75.564l-44.002,25.405c-2.964,1.713 -6.661,1.724 -9.627,0.011l-97.498,-56.279c-39.71,-22.893 -60.754,-70.353 -48.329,-116.727l0.002,-0.003Zm186.345,244.515c-39.681,22.943 -91.303,17.437 -125.253,-16.512c-23.965,-23.965 -33.749,-56.745 -29.368,-87.904l111.769,64.53c4.414,2.549 9.856,2.549 14.271,0l130.876,-75.564l0,50.807c0,3.429 -1.837,6.632 -4.803,8.343l-97.49,56.298l-0.002,0.002Zm179.675,-55.631c0.028,45.837 -30.55,87.793 -76.927,100.216c-32.736,8.774 -66.017,0.856 -90.81,-18.519l111.767,-64.529c4.417,-2.549 7.136,-7.262 7.136,-12.359l0,-151.123l44.001,25.404c2.965,1.713 4.824,4.909 4.824,8.332l0.009,112.578Zm89.986,-66.691c-8.773,32.735 -32.268,57.601 -61.444,69.387l0,-129.058c0,-5.097 -2.718,-9.808 -7.133,-12.359l-130.878,-75.562l44.002,-25.405c2.965,-1.714 6.662,-1.726 9.628,-0.012l97.497,56.278c39.712,22.893 60.754,70.355 48.329,116.729l-0.001,0.002Z\" style=\"\"/></g></g>"
      },
      "claude": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z\" fill=\"#D97757\" fill-rule=\"nonzero\"></path></g>"
      },
      "gemini": {
        "vb": "0 0 24 24",
        "body": "<defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-gemini-0-__UID__\" x1=\"7\" x2=\"11\" y1=\"15.5\" y2=\"12\"><stop stop-color=\"#08B962\"></stop><stop offset=\"1\" stop-color=\"#08B962\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-gemini-1-__UID__\" x1=\"8\" x2=\"11.5\" y1=\"5.5\" y2=\"11\"><stop stop-color=\"#F94543\"></stop><stop offset=\"1\" stop-color=\"#F94543\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-gemini-2-__UID__\" x1=\"3.5\" x2=\"17.5\" y1=\"13.5\" y2=\"12\"><stop stop-color=\"#FABC12\"></stop><stop offset=\".46\" stop-color=\"#FABC12\" stop-opacity=\"0\"></stop></linearGradient></defs><g><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"#3186FF\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#agm-gemini-0-__UID__)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#agm-gemini-1-__UID__)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#agm-gemini-2-__UID__)\"></path><defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-gemini-0-__UID__\" x1=\"7\" x2=\"11\" y1=\"15.5\" y2=\"12\"><stop stop-color=\"#08B962\"></stop><stop offset=\"1\" stop-color=\"#08B962\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-gemini-1-__UID__\" x1=\"8\" x2=\"11.5\" y1=\"5.5\" y2=\"11\"><stop stop-color=\"#F94543\"></stop><stop offset=\"1\" stop-color=\"#F94543\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-gemini-2-__UID__\" x1=\"3.5\" x2=\"17.5\" y1=\"13.5\" y2=\"12\"><stop stop-color=\"#FABC12\"></stop><stop offset=\".46\" stop-color=\"#FABC12\" stop-opacity=\"0\"></stop></linearGradient></defs></g>"
      },
      "gemma": {
        "vb": "0 0 24 24",
        "body": "<defs><linearGradient id=\"agm-gemma-0-__UID__\" x1=\"24.419%\" x2=\"75.194%\" y1=\"75.581%\" y2=\"25.194%\"><stop offset=\"0%\" stop-color=\"#446EFF\"></stop><stop offset=\"36.661%\" stop-color=\"#2E96FF\"></stop><stop offset=\"83.221%\" stop-color=\"#B1C5FF\"></stop></linearGradient></defs><g><defs><linearGradient id=\"agm-gemma-0-__UID__\" x1=\"24.419%\" x2=\"75.194%\" y1=\"75.581%\" y2=\"25.194%\"><stop offset=\"0%\" stop-color=\"#446EFF\"></stop><stop offset=\"36.661%\" stop-color=\"#2E96FF\"></stop><stop offset=\"83.221%\" stop-color=\"#B1C5FF\"></stop></linearGradient></defs><path d=\"M12.34 5.953a8.233 8.233 0 01-.247-1.125V3.72a8.25 8.25 0 015.562 2.232H12.34zm-.69 0c.113-.373.199-.755.257-1.145V3.72a8.25 8.25 0 00-5.562 2.232h5.304zm-5.433.187h5.373a7.98 7.98 0 01-.267.696 8.41 8.41 0 01-1.76 2.65L6.216 6.14zm-.264-.187H2.977v.187h2.915a8.436 8.436 0 00-2.357 5.767H0v.186h3.535a8.436 8.436 0 002.357 5.767H2.977v.186h2.976v2.977h.187v-2.915a8.436 8.436 0 005.767 2.357V24h.186v-3.535a8.436 8.436 0 005.767-2.357v2.915h.186v-2.977h2.977v-.186h-2.915a8.436 8.436 0 002.357-5.767H24v-.186h-3.535a8.436 8.436 0 00-2.357-5.767h2.915v-.187h-2.977V2.977h-.186v2.915a8.436 8.436 0 00-5.767-2.357V0h-.186v3.535A8.436 8.436 0 006.14 5.892V2.977h-.187v2.976zm6.14 14.326a8.25 8.25 0 005.562-2.233H12.34c-.108.367-.19.743-.247 1.126v1.107zm-.186-1.087a8.015 8.015 0 00-.258-1.146H6.345a8.25 8.25 0 005.562 2.233v-1.087zm-8.186-7.285h1.107a8.23 8.23 0 001.125-.247V6.345a8.25 8.25 0 00-2.232 5.562zm1.087.186H3.72a8.25 8.25 0 002.232 5.562v-5.304a8.012 8.012 0 00-1.145-.258zm15.47-.186a8.25 8.25 0 00-2.232-5.562v5.315c.367.108.743.19 1.126.247h1.107zm-1.086.186c-.39.058-.772.144-1.146.258v5.304a8.25 8.25 0 002.233-5.562h-1.087zm-1.332 5.69V12.41a7.97 7.97 0 00-.696.267 8.409 8.409 0 00-2.65 1.76l3.346 3.346zm0-6.18v-5.45l-.012-.013h-5.451c.076.235.162.468.26.696a8.698 8.698 0 001.819 2.688 8.698 8.698 0 002.688 1.82c.228.097.46.183.696.259zM6.14 17.848V12.41c.235.078.468.167.696.267a8.403 8.403 0 012.688 1.799 8.404 8.404 0 011.799 2.688c.1.228.19.46.267.696H6.152l-.012-.012zm0-6.245V6.326l3.29 3.29a8.716 8.716 0 01-2.594 1.728 8.14 8.14 0 01-.696.259zm6.257 6.257h5.277l-3.29-3.29a8.716 8.716 0 00-1.728 2.594 8.135 8.135 0 00-.259.696zm-2.347-7.81a9.435 9.435 0 01-2.88 1.96 9.14 9.14 0 012.88 1.94 9.14 9.14 0 011.94 2.88 9.435 9.435 0 011.96-2.88 9.14 9.14 0 012.88-1.94 9.435 9.435 0 01-2.88-1.96 9.434 9.434 0 01-1.96-2.88 9.14 9.14 0 01-1.94 2.88z\" fill=\"url(#agm-gemma-0-__UID__)\" fill-rule=\"evenodd\"></path></g>"
      },
      "nanobanana": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M8.342 13.16H3.455c-.513 0-.772-.639-.408-1.012l1.608-1.653a3.166 3.166 0 014.565 0l.513.527.006-.015.038.017c.735-1.93.786-2.809.783-5.007v-.275c-.01-1.782-.02-3.935 1.965-4.22 2.603-.375 4.504 4.219 4.815 8.299a3.166 3.166 0 013.38.774l1.609 1.653c.365.375.106 1.012-.407 1.012H19.27c.072.264.11.542.11.828v5.664c0 .914-.994 1.292-1.602.576-.229-.27-1.067-1.25-2.155-2.52-2.92 4.183-10.266 6.462-12.34 3.006a.915.915 0 01-.05 0h-.743a.991.991 0 110-1.982h.246c.014-1.687 1.23-3.148 2.846-3.783a7.448 7.448 0 002.76-1.889zm7.543-2.145c0-.127-.001-.256-.005-.388a15.693 15.693 0 00-.632-3.939c-.38-1.282-.887-2.33-1.425-2.992-.545-.671-.906-.715-1.085-.69-.223.032-.292.098-.322.129-.05.052-.135.176-.209.45-.152.567-.15 1.286-.147 2.186v.244c.002 1.134-.009 2.028-.145 2.92a11.292 11.292 0 01-.537 2.08h4.507zm-3.468 3.056c-1.636 3.166-4.981 4.71-8.118 4.87a.562.562 0 00.057 1.124c3.294-.169 6.921-1.749 8.845-5.081l-.784-.913z\"></path></g>"
      },
      "qwen": {
        "vb": "0 0 24 24",
        "body": "<defs><linearGradient id=\"agm-qwen-0-__UID__\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#6336E7\" stop-opacity=\".84\"></stop><stop offset=\"100%\" stop-color=\"#6F69F7\" stop-opacity=\".84\"></stop></linearGradient></defs><g><path d=\"M12.604 1.34c.393.69.784 1.382 1.174 2.075a.18.18 0 00.157.091h5.552c.174 0 .322.11.446.327l1.454 2.57c.19.337.24.478.024.837-.26.43-.513.864-.76 1.3l-.367.658c-.106.196-.223.28-.04.512l2.652 4.637c.172.301.111.494-.043.77-.437.785-.882 1.564-1.335 2.34-.159.272-.352.375-.68.37-.777-.016-1.552-.01-2.327.016a.099.099 0 00-.081.05 575.097 575.097 0 01-2.705 4.74c-.169.293-.38.363-.725.364-.997.003-2.002.004-3.017.002a.537.537 0 01-.465-.271l-1.335-2.323a.09.09 0 00-.083-.049H4.982c-.285.03-.553-.001-.805-.092l-1.603-2.77a.543.543 0 01-.002-.54l1.207-2.12a.198.198 0 000-.197 550.951 550.951 0 01-1.875-3.272l-.79-1.395c-.16-.31-.173-.496.095-.965.465-.813.927-1.625 1.387-2.436.132-.234.304-.334.584-.335a338.3 338.3 0 012.589-.001.124.124 0 00.107-.063l2.806-4.895a.488.488 0 01.422-.246c.524-.001 1.053 0 1.583-.006L11.704 1c.341-.003.724.032.9.34zm-3.432.403a.06.06 0 00-.052.03L6.254 6.788a.157.157 0 01-.135.078H3.253c-.056 0-.07.025-.041.074l5.81 10.156c.025.042.013.062-.034.063l-2.795.015a.218.218 0 00-.2.116l-1.32 2.31c-.044.078-.021.118.068.118l5.716.008c.046 0 .08.02.104.061l1.403 2.454c.046.081.092.082.139 0l5.006-8.76.783-1.382a.055.055 0 01.096 0l1.424 2.53a.122.122 0 00.107.062l2.763-.02a.04.04 0 00.035-.02.041.041 0 000-.04l-2.9-5.086a.108.108 0 010-.113l.293-.507 1.12-1.977c.024-.041.012-.062-.035-.062H9.2c-.059 0-.073-.026-.043-.077l1.434-2.505a.107.107 0 000-.114L9.225 1.774a.06.06 0 00-.053-.031zm6.29 8.02c.046 0 .058.02.034.06l-.832 1.465-2.613 4.585a.056.056 0 01-.05.029.058.058 0 01-.05-.029L8.498 9.841c-.02-.034-.01-.052.028-.054l.216-.012 6.722-.012z\" fill=\"url(#agm-qwen-0-__UID__)\" fill-rule=\"nonzero\"></path><defs><linearGradient id=\"agm-qwen-0-__UID__\" x1=\"0%\" x2=\"100%\" y1=\"0%\" y2=\"0%\"><stop offset=\"0%\" stop-color=\"#6336E7\" stop-opacity=\".84\"></stop><stop offset=\"100%\" stop-color=\"#6F69F7\" stop-opacity=\".84\"></stop></linearGradient></defs></g>"
      },
      "zai": {
        "vb": "0 0 24 24",
        "body": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M12.105 2L9.927 4.953H.653L2.83 2h9.276zM23.254 19.048L21.078 22h-9.242l2.174-2.952h9.244zM24 2L9.264 22H0L14.736 2H24z\"/>"
      },
      "kimi": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z\" fill=\"#1783FF\"></path><path d=\"M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z\" fill=\"currentColor\"></path></g>"
      },
      "minimax": {
        "vb": "0 0 24 24",
        "body": "<defs><linearGradient id=\"agm-minimax-0-__UID__\" x1=\"0%\" x2=\"100.182%\" y1=\"50.057%\" y2=\"50.057%\"><stop offset=\"0%\" stop-color=\"#E2167E\"></stop><stop offset=\"100%\" stop-color=\"#FE603C\"></stop></linearGradient></defs><g><defs><linearGradient id=\"agm-minimax-0-__UID__\" x1=\"0%\" x2=\"100.182%\" y1=\"50.057%\" y2=\"50.057%\"><stop offset=\"0%\" stop-color=\"#E2167E\"></stop><stop offset=\"100%\" stop-color=\"#FE603C\"></stop></linearGradient></defs><path d=\"M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z\" fill=\"url(#agm-minimax-0-__UID__)\" fill-rule=\"nonzero\"></path></g>"
      },
      "grok": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815\"></path></g>"
      },
      "meta": {
        "vb": "-0.5 -5 31 30",
        "body": "<defs><linearGradient id=\"agm-meta-0-__UID__\" x1=\"75.904%\" x2=\"33.275%\" y1=\"89.153%\" y2=\"23.044%\"><stop offset=\".06%\" stop-color=\"#0867DF\"></stop><stop offset=\"45.39%\" stop-color=\"#0668E1\"></stop><stop offset=\"100%\" stop-color=\"#0064E0\"></stop></linearGradient><linearGradient id=\"agm-meta-1-__UID__\" x1=\"21.67%\" x2=\"97.068%\" y1=\"75.837%\" y2=\"24.022%\"><stop offset=\"13.23%\" stop-color=\"#0064DF\"></stop><stop offset=\"99.88%\" stop-color=\"#0064E0\"></stop></linearGradient><linearGradient id=\"agm-meta-2-__UID__\" x1=\"38.247%\" x2=\"60.91%\" y1=\"89.127%\" y2=\"16.131%\"><stop offset=\"1.47%\" stop-color=\"#0072EC\"></stop><stop offset=\"68.81%\" stop-color=\"#0064DF\"></stop></linearGradient><linearGradient id=\"agm-meta-3-__UID__\" x1=\"47.027%\" x2=\"52.153%\" y1=\"90.19%\" y2=\"15.745%\"><stop offset=\"7.31%\" stop-color=\"#007CF6\"></stop><stop offset=\"99.43%\" stop-color=\"#0072EC\"></stop></linearGradient><linearGradient id=\"agm-meta-4-__UID__\" x1=\"52.155%\" x2=\"47.591%\" y1=\"58.289%\" y2=\"37.023%\"><stop offset=\"7.31%\" stop-color=\"#007FF9\"></stop><stop offset=\"100%\" stop-color=\"#007CF6\"></stop></linearGradient><linearGradient id=\"agm-meta-5-__UID__\" x1=\"37.689%\" x2=\"61.961%\" y1=\"12.556%\" y2=\"63.605%\"><stop offset=\"7.31%\" stop-color=\"#007FF9\"></stop><stop offset=\"100%\" stop-color=\"#0082FB\"></stop></linearGradient><linearGradient id=\"agm-meta-6-__UID__\" x1=\"42.496%\" x2=\"59.964%\" y1=\"56.072%\" y2=\"27.099%\"><stop offset=\"0%\" stop-color=\"#007FF8\"></stop><stop offset=\"100%\" stop-color=\"#0082FB\"></stop></linearGradient><linearGradient id=\"agm-meta-7-__UID__\" x1=\"43.753%\" x2=\"57.613%\" y1=\"6.235%\" y2=\"98.514%\"><stop offset=\"0%\" stop-color=\"#0082FB\"></stop><stop offset=\"99.95%\" stop-color=\"#0081FA\"></stop></linearGradient><linearGradient id=\"agm-meta-8-__UID__\" x1=\"60.07%\" x2=\"39.865%\" y1=\"4.661%\" y2=\"69.077%\"><stop offset=\"6.19%\" stop-color=\"#0081FA\"></stop><stop offset=\"100%\" stop-color=\"#0080F9\"></stop></linearGradient><linearGradient id=\"agm-meta-9-__UID__\" x1=\"30.254%\" x2=\"61.097%\" y1=\"59.32%\" y2=\"33.244%\"><stop offset=\"0%\" stop-color=\"#027AF3\"></stop><stop offset=\"100%\" stop-color=\"#0080F9\"></stop></linearGradient><linearGradient id=\"agm-meta-10-__UID__\" x1=\"20.433%\" x2=\"82.112%\" y1=\"50.001%\" y2=\"50.001%\"><stop offset=\"0%\" stop-color=\"#0377EF\"></stop><stop offset=\"99.94%\" stop-color=\"#0279F1\"></stop></linearGradient><linearGradient id=\"agm-meta-11-__UID__\" x1=\"40.289%\" x2=\"72.427%\" y1=\"35.298%\" y2=\"57.811%\"><stop offset=\".19%\" stop-color=\"#0471E9\"></stop><stop offset=\"100%\" stop-color=\"#0377EF\"></stop></linearGradient><linearGradient id=\"agm-meta-12-__UID__\" x1=\"32.228%\" x2=\"68.028%\" y1=\"19.719%\" y2=\"84.908%\"><stop offset=\"27.65%\" stop-color=\"#0867DF\"></stop><stop offset=\"100%\" stop-color=\"#0471E9\"></stop></linearGradient></defs><path d=\"M8.627 0h-.029l-.04 3.27.028-.001c2.146 0 3.81 1.696 7.43 7.807l.22.372.014.024 2.026-3.047-.014-.023a60.949 60.949 0 00-1.374-2.146 35.014 35.014 0 00-1.47-2.036C13.026 1.165 11.024 0 8.628 0z\" fill=\"url(#agm-meta-0-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M8.598 0C6.19.013 4.062 1.573 2.525 3.961a5.44 5.44 0 00-.013.021l2.82 1.54.015-.022c.897-1.354 2.014-2.218 3.211-2.23l.027-.001L8.627 0h-.03z\" fill=\"url(#agm-meta-1-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M2.525 3.963l-.013.02C1.502 5.56.749 7.494.342 9.58l-.005.027 3.17.75c0-.01.002-.018.004-.028.339-1.833.984-3.533 1.822-4.806l.013-.02-2.82-1.54z\" fill=\"url(#agm-meta-2-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M3.511 10.33L.342 9.582l-.005.027A18.541 18.541 0 000 13.09v.028l3.25.292v-.029a15.728 15.728 0 01.262-3.05z\" fill=\"url(#agm-meta-3-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M3.349 14.422a6.822 6.822 0 01-.099-1.017v-.028L0 13.085v.031a11.105 11.105 0 00.183 2.064l3.17-.731a5.131 5.131 0 01-.004-.027z\" fill=\"url(#agm-meta-4-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M4.09 16.112c-.354-.387-.605-.945-.736-1.659l-.005-.027-3.171.731.005.027c.24 1.262.71 2.313 1.383 3.108l.018.022 2.524-2.181a2.635 2.635 0 01-.019-.02z\" fill=\"url(#agm-meta-5-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M16.89 2.432a19.722 19.722 0 00-1.471 1.79c.472.604.96 1.281 1.47 2.038.6-.93 1.16-1.682 1.71-2.258l.019-.02-1.728-1.55z\" fill=\"url(#agm-meta-6-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M30.019 12.656c-.075-4.333-1.588-8.207-3.833-10.495l-.02-.02-1.987 1.78.02.02c1.689 1.74 2.848 4.975 2.953 8.714v.028l2.867.001v-.028z\" fill=\"url(#agm-meta-7-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M30.02 12.687l-.001-.028h-2.867v.027c.005.176.008.352.008.53 0 1.02-.152 1.843-.461 2.438l-.014.027 2.137 2.228.016-.024c.776-1.2 1.183-2.868 1.183-4.89 0-.103 0-.205-.002-.308z\" fill=\"url(#agm-meta-8-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M26.7 15.65l-.015.026c-.267.502-.649.836-1.147.982l.974 3.079a4.372 4.372 0 00.547-.229 4.45 4.45 0 001.709-1.522 4.18 4.18 0 00.055-.081l.015-.025-2.139-2.23z\" fill=\"url(#agm-meta-9-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M24.917 16.742c-.327 0-.615-.049-.897-.175l-.998 3.151c.56.192 1.16.279 1.826.279.615 0 1.179-.092 1.69-.27l-.974-3.077c-.21.063-.428.094-.647.092z\" fill=\"url(#agm-meta-10-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M22.92 15.667l-.018-.021-2.296 2.393.02.02c.797.853 1.56 1.382 2.423 1.672l.997-3.15c-.364-.156-.716-.44-1.125-.914z\" fill=\"url(#agm-meta-11-__UID__)\" transform=\"translate(2 2)\"></path><path d=\"M22.902 15.643c-.688-.802-1.54-2.139-2.88-4.3l-1.746-2.92-.014-.023-2.026 3.046.014.024 1.237 2.087c1.2 2.012 2.177 3.467 3.12 4.48l.019.02 2.295-2.392a2.945 2.945 0 01-.019-.022z\" fill=\"url(#agm-meta-12-__UID__)\" transform=\"translate(2 2)\"></path>"
      },
      "bytedance": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z\" fill=\"#00C8D2\" fill-rule=\"nonzero\"></path><path d=\"M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z\" fill=\"#3C8CFF\" fill-rule=\"nonzero\"></path><path d=\"M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z\" fill=\"currentColor\" fill-rule=\"nonzero\"></path><path d=\"M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z\" fill=\"#325AB4\"></path></g>"
      },
      "mistral": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M3.428 3.4h3.429v3.428H3.428V3.4zm13.714 0h3.43v3.428h-3.43V3.4z\" fill=\"gold\"></path><path d=\"M3.428 6.828h6.857v3.429H3.429V6.828zm10.286 0h6.857v3.429h-6.857V6.828z\" fill=\"#FFAF00\"></path><path d=\"M3.428 10.258h17.144v3.428H3.428v-3.428z\" fill=\"#FF8205\"></path><path d=\"M3.428 13.686h3.429v3.428H3.428v-3.428zm6.858 0h3.429v3.428h-3.429v-3.428zm6.856 0h3.43v3.428h-3.43v-3.428z\" fill=\"#FA500F\"></path><path d=\"M0 17.114h10.286v3.429H0v-3.429zm13.714 0H24v3.429H13.714v-3.429z\" fill=\"#E10500\"></path></g>"
      },
      "stepfun": {
        "vb": "0 0 24 24",
        "body": "<defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-stepfun-0-__UID__\" x1=\"1.646\" x2=\"18.342\" y1=\"1.916\" y2=\"22.091\"><stop stop-color=\"#01A9FF\"></stop><stop offset=\"1\" stop-color=\"#0160FF\"></stop></linearGradient></defs><g><path d=\"M22.012 0h1.032v.927H24v.968h-.956V3.78h-1.032V1.896h-1.878v-.97h1.878V0zM2.6 12.371V1.87h.969v10.502h-.97zm10.423.66h10.95v.918h-6.208v9.579h-4.742V13.03zM5.629 3.333v12.356H0v4.51h10.386V8L20.859 8l-.003-4.668-15.227.001z\" fill=\"url(#agm-stepfun-0-__UID__)\" fill-rule=\"evenodd\"></path><defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-stepfun-0-__UID__\" x1=\"1.646\" x2=\"18.342\" y1=\"1.916\" y2=\"22.091\"><stop stop-color=\"#01A9FF\"></stop><stop offset=\"1\" stop-color=\"#0160FF\"></stop></linearGradient></defs></g>"
      },
      "cohere": {
        "vb": "0 0 24 24",
        "body": "<g><path clip-rule=\"evenodd\" d=\"M8.128 14.099c.592 0 1.77-.033 3.398-.703 1.897-.781 5.672-2.2 8.395-3.656 1.905-1.018 2.74-2.366 2.74-4.18A4.56 4.56 0 0018.1 1H7.549A6.55 6.55 0 001 7.55c0 3.617 2.745 6.549 7.128 6.549z\" fill=\"#39594D\" fill-rule=\"evenodd\"></path><path clip-rule=\"evenodd\" d=\"M9.912 18.61a4.387 4.387 0 012.705-4.052l3.323-1.38c3.361-1.394 7.06 1.076 7.06 4.715a5.104 5.104 0 01-5.105 5.104l-3.597-.001a4.386 4.386 0 01-4.386-4.387z\" fill=\"#D18EE2\" fill-rule=\"evenodd\"></path><path d=\"M4.776 14.962A3.775 3.775 0 001 18.738v.489a3.776 3.776 0 007.551 0v-.49a3.775 3.775 0 00-3.775-3.775z\" fill=\"#FF7759\"></path></g>"
      },
      "baidu": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M8.859 11.735c1.017-1.71 4.059-3.083 6.202.286 1.579 2.284 4.284 4.397 4.284 4.397s2.027 1.601.73 4.684c-1.24 2.956-5.64 1.607-6.005 1.49l-.024-.009s-1.746-.568-3.776-.112c-2.026.458-3.773.286-3.773.286l-.045-.001c-.328-.01-2.38-.187-3.001-2.968-.675-3.028 2.365-4.687 2.592-4.968.226-.288 1.802-1.37 2.816-3.085zm.986 1.738v2.032h-1.64s-1.64.138-2.213 2.014c-.2 1.252.177 1.99.242 2.148.067.157.596 1.073 1.927 1.342h3.078v-7.514l-1.394-.022zm3.588 2.191l-1.44.024v3.956s.064.985 1.44 1.344h3.541v-5.3h-1.528v3.979h-1.46s-.466-.068-.553-.447v-3.556zM9.82 16.715v3.06H8.58s-.863-.045-1.126-1.049c-.136-.445.02-.959.088-1.16.063-.203.353-.671.951-.85H9.82zm9.525-9.036c2.086 0 2.646 2.06 2.646 2.742 0 .688.284 3.597-2.309 3.655-2.595.057-2.704-1.77-2.704-3.08 0-1.374.277-3.317 2.367-3.317zM4.24 6.08c1.523-.135 2.645 1.55 2.762 2.513.07.625.393 3.486-1.975 4-2.364.515-3.244-2.249-2.984-3.544 0 0 .28-2.797 2.197-2.969zm8.847-1.483c.14-1.31 1.69-3.316 2.931-3.028 1.236.285 2.367 1.944 2.137 3.37-.224 1.428-1.345 3.313-3.095 3.082-1.748-.226-2.143-1.823-1.973-3.424zM9.425 1c1.307 0 2.364 1.519 2.364 3.398 0 1.879-1.057 3.4-2.364 3.4s-2.367-1.521-2.367-3.4C7.058 2.518 8.118 1 9.425 1z\" fill=\"#2932E1\" fill-rule=\"nonzero\"></path></g>"
      },
      "tencent": {
        "vb": "0 0 96 96",
        "body": "<path fill=\"#0052d9\" d=\"M12.505 60.485c0-9.703 3.905-18.488 10.21-24.897v-.03a10.02 10.02 0 0 0 2.653-6.785c0-5.555-4.51-10.057-10.075-10.057a10.07 10.07 0 0 0-8.916 5.388A47.74 47.74 0 0 0-.003 48c0 25.897 20.547 46.99 46.252 47.948C27.445 95 12.495 79.482 12.495 60.474zM46.25 95.941c.605.032 1.221.042 1.827.042-.616 0-1.221-.02-1.827-.042\"/><path fill=\"#a7ddf4\" d=\"M48.087 96c26.558 0 48.088-21.49 48.088-48S74.645 0 48.087 0C21.528 0-.003 21.49-.003 48s21.531 48 48.09 48\"/><path fill=\"#0052d9\" d=\"M49.318.031C62.024.677 72.12 11.161 72.12 24S61.356 48 48.076 48 24.03 58.744 24.03 72s10.764 24 24.045 24c.417 0 .825-.01 1.242-.031C75.305 95.312 96.165 74.095 96.165 48S75.305.688 49.318.031\"/><path fill=\"#00baff\" d=\"M48.547.02c10.117.251 18.24 8.494 18.24 18.644 0 8.567-5.795 15.997-14.262 18.144 0 0 .073-.01.188-.032-7.256 1.543-12.696 7.973-12.696 15.674 0 8.858 7.194 16.028 16.057 16.028 2.297 0 5.44-.542 7.413-1.407 12.79-5.159 20.87-17.622 20.87-32.243C84.358 15.59 68.74 0 49.467 0c-.313 0-.616.01-.92.02m5.084 36.6h.053z\"/><path fill=\"#fff\" d=\"M48.547 0.019C58.664 0.269 66.78699999999999 8.512 66.78699999999999 18.662C66.78699999999999 27.229 60.89699999999999 34.669 52.52499999999999 36.806C46.14499999999999 38.275 41.43699999999999 43.297999999999995 40.32999999999999 49.269C40.32999999999999 49.269 43.77599999999999 47.986999999999995 48.03499999999999 47.986999999999995H48.00399999999999H48.087999999999994C61.367999999999995 47.986999999999995 72.13199999999999 37.242999999999995 72.13199999999999 23.986999999999995C72.13199999999999 10.730999999999995 61.608 0.27 48.547 0.02\"/>"
      },
      "microsoft": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M11.49 2H2v9.492h9.492V2h-.002z\" fill=\"#F25022\"></path><path d=\"M22 2h-9.492v9.492H22V2z\" fill=\"#7FBA00\"></path><path d=\"M11.49 12.508H2V22h9.492v-9.492h-.002z\" fill=\"#00A4EF\"></path><path d=\"M22 12.508h-9.492V22H22v-9.492z\" fill=\"#FFB900\"></path></g>"
      },
      "nvidia": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M10.212 8.976V7.62c.127-.01.256-.017.388-.021 3.596-.117 5.957 3.184 5.957 3.184s-2.548 3.647-5.282 3.647a3.227 3.227 0 01-1.063-.175v-4.109c1.4.174 1.681.812 2.523 2.258l1.873-1.627a4.905 4.905 0 00-3.67-1.846 6.594 6.594 0 00-.729.044m0-4.476v2.025c.13-.01.259-.019.388-.024 5.002-.174 8.261 4.226 8.261 4.226s-3.743 4.69-7.643 4.69c-.338 0-.675-.031-1.007-.092v1.25c.278.038.558.057.838.057 3.629 0 6.253-1.91 8.794-4.169.421.347 2.146 1.193 2.501 1.564-2.416 2.083-8.048 3.763-11.24 3.763-.308 0-.603-.02-.894-.048V19.5H24v-15H10.21zm0 9.756v1.068c-3.356-.616-4.287-4.21-4.287-4.21a7.173 7.173 0 014.287-2.138v1.172h-.005a3.182 3.182 0 00-2.502 1.178s.615 2.276 2.507 2.931m-5.961-3.3c1.436-1.935 3.604-3.148 5.961-3.336V6.523C5.81 6.887 2 10.723 2 10.723s2.158 6.427 8.21 7.015v-1.166C5.77 16 4.25 10.958 4.25 10.958h-.002z\" fill=\"#74B71B\" fill-rule=\"nonzero\"></path></g>"
      },
      "perplexity": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M19.785 0v7.272H22.5V17.62h-2.935V24l-7.037-6.194v6.145h-1.091v-6.152L4.392 24v-6.465H1.5V7.188h2.884V0l7.053 6.494V.19h1.09v6.49L19.786 0zm-7.257 9.044v7.319l5.946 5.234V14.44l-5.946-5.397zm-1.099-.08l-5.946 5.398v7.235l5.946-5.234V8.965zm8.136 7.58h1.844V8.349H13.46l6.105 5.54v2.655zm-8.982-8.28H2.59v8.195h1.8v-2.576l6.192-5.62zM5.475 2.476v4.71h5.115l-5.115-4.71zm13.219 0l-5.115 4.71h5.115v-4.71z\" fill=\"#22B8CD\" fill-rule=\"nonzero\"></path></g>"
      },
      "xiaomimimo": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M.958 15.936a.459.459 0 01.459.44v2.729a.46.46 0 01-.918 0v-2.729a.459.459 0 01.459-.44zm4.814-2.035a.46.46 0 01.553.45v4.754a.458.458 0 11-.918 0V15.48L3.74 17.202a.462.462 0 01-.655.016.462.462 0 01-.065-.082L.628 14.67a.459.459 0 01.658-.637l2.124 2.187 2.127-2.188a.46.46 0 01.235-.13zm2.068.004a.46.46 0 01.458.445v4.755a.46.46 0 01-.458.458.459.459 0 01-.458-.458V14.35a.459.459 0 01.458-.445zm1.973 2.014a.46.46 0 01.46.457v2.729a.46.46 0 01-.784.324.46.46 0 01-.134-.324v-2.729a.46.46 0 01.458-.458zm.002-2.045a.458.458 0 01.328.157l2.127 2.19 2.125-2.19a.459.459 0 01.784.318v4.756a.46.46 0 01-.455.458.46.46 0 01-.458-.458V15.48l-1.667 1.723a.46.46 0 01-.65.008l-.005-.005c0-.002-.002-.002-.004-.003l-2.455-2.534a.46.46 0 01-.008-.667.461.461 0 01.338-.128zm6.797 1.206a.46.46 0 01.53.651A1.966 1.966 0 0019.81 18.4a.462.462 0 01.623.18.46.46 0 01-.181.624 2.863 2.863 0 01-1.38.353l-.142-.004a2.88 2.88 0 01-2.393-4.263.461.461 0 01.274-.21zm.864-.931a2.884 2.884 0 013.915 3.914.46.46 0 01-.402.24l-.057-.004a.458.458 0 01-.164-.055.46.46 0 01-.182-.622 1.967 1.967 0 00-2.669-2.67.459.459 0 11-.441-.803zM9.59 6.368c1.481 0 1.696 1.202 1.696 1.654v2.648h-.917v-.432c-.26.346-.792.535-1.36.535-.133 0-1.289-.03-1.384-1.136-.082-.932.675-1.61 2.053-1.61h.691c0-.563-.367-.886-.983-.886-.44.013-.864.174-1.2.458l-.36-.664c.484-.379 1.012-.567 1.764-.567zm4.427.1c1.263 0 2.082.97 2.083 2.15 0 1.181-.824 2.154-2.083 2.154-1.26 0-2.084-.972-2.084-2.152 0-1.18.82-2.153 2.084-2.153zm6.801.015c.68 0 1.202.465 1.197 1.548v2.642H21.1V8.29c0-.312-.002-.98-.63-.98s-.628.667-.628.838v2.524h-.89V8.148c0-.17-.001-.838-.63-.838-.628 0-.628.668-.628.98v2.383h-.917v-4.03h.917V7a1.22 1.22 0 01.947-.516c.398 0 .76.193.982.686a1.321 1.321 0 011.195-.686zm-18.093.872l1.457-1.772H5.32L3.311 8.07l2.14 2.602H4.24L2.725 8.796 1.21 10.672H0L2.138 8.07.13 5.583h1.138l1.458 1.772zm4.149 3.317h-.916V6.644h.916v4.028zm16.99 0h-.916V6.644h.916v4.028zM9.925 8.71c-1.055 0-1.359.412-1.326.742.032.329.324.537.757.537a1.013 1.013 0 001.014-.968l.002-.31h-.447zM14.018 7.3c-.663 0-1.184.487-1.184 1.32 0 .832.52 1.32 1.184 1.32.662 0 1.182-.49 1.182-1.32 0-.832-.52-1.32-1.182-1.32zM6.417 5.001a.568.568 0 01.587.582.588.588 0 01-1.175 0A.57.57 0 016.417 5zm16.991 0a.57.57 0 01.592.582.588.588 0 01-1.174 0 .57.57 0 01.357-.542.572.572 0 01.225-.04z\"></path></g>"
      },
      "spark": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M2 13.08C2 9.182 4.772 6.367 9.32 2.122c-.65 7.883 6.41 8.272 5.023 12.214-.99 2.815-4.244 1.949-4.59 1.342 0 0 1.212.347 1.385-.866.174-1.213-2.252-1.862-3.81-4.937-2.6 2.988-.954 9.008 4.2 9.008 4.764 0 6.583-4.937 4.894-8.099 0 0 4.071.693 4.418 3.811.346 3.119-3.638 8.533-9.095 8.403C6.288 22.868 2 18.84 2 13.08z\" fill=\"#3DC8F9\"></path><path d=\"M17.852 6.107L11.615 0c-.52 5.933.866 8.374 4.894 9.485 2.729.753 3.307 1.04 4.504 2.772-.338-2.407-.78-3.812-3.161-6.15z\" fill=\"#EA0100\"></path><path clip-rule=\"evenodd\" d=\"M9.033 18.323c.709.354 1.542.56 2.495.56 4.764 0 6.583-4.937 4.894-8.099 0 0 4.071.693 4.418 3.811.156 1.403-.565 3.27-1.902 4.89-3.458 1.57-7.29.84-9.905-1.162z\" fill=\"#1652D8\" fill-rule=\"evenodd\"></path></g>"
      },
      "huawei": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M10.341 17.042s.062-.061 0-.061C7.516 10.902 3.646 6.22 3.646 6.22S1.557 8.168 1.68 10.174c.061 1.52 1.228 2.37 1.228 2.37 1.843 1.763 6.266 4.012 7.31 4.499h.123zm-.737 1.52c0-.061-.123-.061-.123-.061l-7.371.243c.798 1.398 2.15 2.492 3.563 2.188.983-.243 3.194-1.763 3.87-2.25.123-.12.061-.12.061-.12zm.123-.67c.062-.06 0-.12 0-.12C6.471 15.581.206 12.3.206 12.3c-.553 1.763.184 3.161.184 3.161.798 1.702 2.334 2.189 2.334 2.189.676.303 1.413.303 1.413.303h5.529c.061 0 .061-.06.061-.06zm.492-14.831c-.308 0-1.168.243-1.168.243-1.965.486-2.395 2.249-2.395 2.249-.369 1.094 0 2.31 0 2.31.675 2.857 3.87 7.598 4.545 8.57l.062.062c.061 0 .061-.061.061-.061C12.43 5.796 10.22 3.06 10.22 3.06zm2.457 13.373c.061 0 .123-.061.123-.061.737-1.033 3.87-5.714 4.545-8.57 0 0 .369-1.399 0-2.31 0 0-.491-1.764-2.457-2.25 0 0-.553-.121-1.167-.243 0 0-2.211 2.796-1.106 13.312 0 .122.062.122.062.122zm1.72 2.067s-.062 0-.062.06v.122c.738.486 2.826 2.006 3.87 2.249 0 0 1.905.669 3.563-2.188l-7.371-.243zm9.398-6.261s-6.265 3.343-9.521 5.531c0 0-.062.06-.062.122 0 0 0 .06.062.06h5.651s.553 0 1.29-.303c0 0 1.536-.487 2.396-2.25 0-.06.737-1.458.184-3.16zM13.66 17.042s.061.06.122 0c1.045-.547 5.468-2.736 7.31-4.499 0 0 1.168-.911 1.23-2.37.122-2.067-1.967-3.951-1.967-3.951s-3.87 4.559-6.695 10.698c0 0-.062.06 0 .122z\" fill=\"#C7000B\"></path></g>"
      },
      "nova": {
        "vb": "0 0 32 32",
        "body": "<defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-nova-0-__UID__\" x1=\"33.663\" x2=\"-2.086\" y1=\"33.633\" y2=\"-1.901\"><stop stop-color=\"#ff6200\"></stop><stop offset=\".399\" stop-color=\"#e433ff\"></stop><stop offset=\".96\" stop-color=\"#6842ff\"></stop></linearGradient></defs><path d=\"m17.865 23.28 1.533 1.543c.07.07.092.175.055.267l-2.398 6.118A1.24 1.24 0 0 1 15.9 32c-.51 0-.969-.315-1.155-.793l-3.451-8.804-5.582 5.617a.246.246 0 0 1-.35 0l-1.407-1.415a.25.25 0 0 1 0-.352l6.89-6.932a1.3 1.3 0 0 1 .834-.398 1.25 1.25 0 0 1 1.232.79l2.992 7.63 1.557-3.977a.248.248 0 0 1 .408-.085zm8.224-19.3-5.583 5.617-3.45-8.805a1.24 1.24 0 0 0-1.43-.762c-.414.092-.744.407-.899.805l-2.38 6.072a.25.25 0 0 0 .055.267l1.533 1.543c.127.127.34.082.407-.085L15.9 4.655l2.991 7.629a1.24 1.24 0 0 0 2.035.425l6.922-6.965a.25.25 0 0 0 0-.352L26.44 3.977a.246.246 0 0 0-.35 0zM8.578 17.566l-3.953-1.567 7.582-3.01c.49-.195.815-.685.785-1.24a1.3 1.3 0 0 0-.395-.84l-6.886-6.93a.246.246 0 0 0-.35 0L3.954 5.395a.25.25 0 0 0 0 .353l5.583 5.617-8.75 3.472a1.25 1.25 0 0 0 0 2.325l6.079 2.412a.24.24 0 0 0 .266-.055l1.533-1.542a.25.25 0 0 0-.085-.41zm22.434-2.73-6.08-2.412a.24.24 0 0 0-.265.055l-1.533 1.542a.25.25 0 0 0 .084.41L27.172 16l-7.583 3.01a1.255 1.255 0 0 0-.785 1.24c.018.317.172.614.395.84l6.89 6.931a.246.246 0 0 0 .35 0l1.406-1.415a.25.25 0 0 0 0-.352l-5.582-5.617 8.75-3.472a1.25 1.25 0 0 0 0-2.325z\" fill=\"url(#agm-nova-0-__UID__)\"></path>"
      },
      "ibm": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"#054ADA\" fill-rule=\"evenodd\"><path clip-rule=\"evenodd\" d=\"M24 16.333V17h-3.158v-.667H24zm-7.579 0V17h-3.158v-.667h3.158zm2.464 0L18.63 17l-.25-.667h.504zm-7.075 0a2.528 2.528 0 01-1.717.667h-5.04v-.667h6.757zm-7.389 0V17H0v-.667h4.421zm12-1.333v.667h-3.158V15h3.158zm2.958 0l-.246.667h-1L17.885 15h1.494zm-6.937 0c-.057.237-.148.46-.265.667H5.053V15h7.39zm-8.02 0v.667H0V15h4.421zM24 15v.667h-3.158V15H24zm-1.263-1.333v.666h-1.895v-.666h1.895zm-6.316 0v.666h-1.895v-.666h1.895zm3.453 0l-.248.666h-1.989l-.25-.666h2.487zm-7.52 0c.056.212.088.435.088.666h-2.337v-.666h2.249zm-4.143 0v.666H6.316v-.666H8.21zm-5.053 0v.666H1.263v-.666h1.895zm19.579-1.334V13h-1.895v-.667h1.895zm-6.316 0V13h-1.895v-.667h1.895zm3.948 0l-.247.667h-2.987l-.245-.667h3.48zm-8.792 0c.218.188.405.414.55.667H6.315v-.667h5.26zm-8.42 0V13H1.264v-.667h1.895zM18.456 11l.177.539.176-.539h3.929v.667h-1.895v-.613l-.215.613H16.63l-.209-.613v.613h-1.895V11h3.929zM3.158 11v.667H1.263V11h1.895zm8.968 0a2.555 2.555 0 01-.55.667h-5.26V11h5.81zm10.61-1.333v.666h-3.709l.224-.666h3.486zm-4.722 0l.224.666h-3.712v-.666h3.488zm-5.572 0c0 .23-.032.454-.088.666h-2.249v-.666h2.337zm-4.231 0v.666H6.316v-.666H8.21zm-5.053 0v.666H1.263v-.666h1.895zm14.419-1.334l.22.667h-4.534v-.667h4.314zm6.423 0V9h-4.536l.229-.667H24zm-11.823 0c.117.206.208.43.265.667h-7.39v-.667h7.125zm-7.756 0V9H0v-.667h4.421zM17.133 7l.224.667h-4.094V7h3.87zM24 7v.667h-4.089L20.13 7H24zM10.093 7c.662 0 1.264.253 1.717.667H5.053V7h5.04zM4.42 7v.667H0V7h4.421z\"></path></g>"
      },
      "upstage": {
        "vb": "0 0 24 24",
        "body": "<defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-upstage-0-__UID__\" x1=\"11.927\" x2=\"11.927\" y2=\"24\"><stop offset=\"0\" stop-color=\"#AEBCFE\"></stop><stop offset=\"1\" stop-color=\"#805DFA\"></stop></linearGradient></defs><g><path d=\"M19.763 0l-.373 1.297h2.594L22.354 0h-2.591zM16.192 2.27l-.376 1.298h5.52l.37-1.298h-5.514zM12.897 4.54l-.376 1.298h8.166l.37-1.298h-8.16zM2.85 6.81l-.377 1.298h17.565l.37-1.297H2.848zM3.884 9.081l-.376 1.297H19.39l.37-1.297H3.882zM4.088 24l.376-1.297H1.866L1.5 24h2.588zM7.662 21.73l.376-1.297H2.515L2.15 21.73h5.513zM10.957 19.459l.376-1.297h-8.17l-.366 1.297h8.16zM21.005 17.189l.376-1.297H3.812l-.366 1.297h17.559zM19.967 14.919l.376-1.297H4.461l-.366 1.297h15.872zM18.786 12.649l.376-1.297H4.26l-.366 1.297h14.893z\" fill=\"url(#agm-upstage-0-__UID__)\"></path><defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"agm-upstage-0-__UID__\" x1=\"11.927\" x2=\"11.927\" y2=\"24\"><stop offset=\"0\" stop-color=\"#AEBCFE\"></stop><stop offset=\"1\" stop-color=\"#805DFA\"></stop></linearGradient></defs></g>"
      },
      "sensenova": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M23 8.333h-7.333v7.334H23V8.333z\" fill=\"currentColor\"></path><path d=\"M1 1v14.667h7.333V8.333h7.334V1H1z\" fill=\"#5B2AD8\"></path><path d=\"M14.038 4.333h.17l1.459 1.456v.17l-1.63-1.626zM13.224 4.333h.17l2.273 2.268v.17l-2.443-2.438zM12.41 4.333h.17l3.087 3.08v.17l-3.257-3.25zM11.596 4.333h.17l3.9 3.892v.108h-.06l-4.01-4zM10.782 4.333h.17l4.01 4h-.17l-4.01-4zM9.968 4.333h.17l4.009 4h-.17l-4.01-4zM9.154 4.333h.17l4.009 4h-.17l-4.01-4zM8.34 4.333h.17l4.01 4h-.17l-4.01-4zM7.521 4.333h.17l4.01 4h-.17l-4.01-4zM6.707 4.333h.17l4.01 4h-.17l-4.01-4zM5.892 4.333h.17l4.009 4h-.17l-4.01-4zM5.077 4.333h.17l4.01 4h-.17l-4.01-4zM4.333 4.403v-.07h.1l4.01 4h-.11v.06l-4-3.99zM4.333 5.215v-.17l4 3.991v.17l-4-3.99zM4.333 6.027v-.17l4 3.991v.17l-4-3.99zM4.333 6.84v-.17l4 3.99v.17l-4-3.99zM4.333 7.652v-.17l4 3.99v.17l-4-3.99zM4.333 8.464v-.17l4 3.99v.17l-4-3.99zM4.333 9.276v-.17l4 3.991v.17l-4-3.991zM4.333 10.088v-.17l4 3.991v.17l-4-3.991zM4.333 10.9v-.17l4 3.991v.17l-4-3.991zM4.333 11.712v-.17l4 3.991v.134h-.036l-3.964-3.955zM4.333 12.526v-.17l3.318 3.31h-.17l-3.148-3.14zM4.333 13.34v-.169l2.502 2.496h-.17L4.333 13.34zM4.333 14.152v-.169l1.688 1.684h-.17l-1.518-1.514zM4.333 14.965v-.17l.874.872h-.17l-.704-.702zM15.667 5.146l-.815-.813h.17l.645.644v.169z\" fill=\"currentColor\"></path><path d=\"M23 15.667h-7.333V23H23v-7.333z\" fill=\"#5B2AD8\"></path><path d=\"M15.667 15.667H8.333V23h7.334v-7.333z\" fill=\"currentColor\"></path></g>"
      },
      "longcat": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path clip-rule=\"evenodd\" d=\"M.507 19.883a.507.507 0 01-.489-.642L4.29 3.745a1.013 1.013 0 011.533-.578l5.622 3.687a1.013 1.013 0 001.11 0L18.2 3.165a1.013 1.013 0 011.532.58l4.25 15.497a.506.506 0 01-.49.64H18.07a6.297 6.297 0 001.53-4.115v-.177a6.09 6.09 0 00-1.513-4.017l-.697-3.495a.438.438 0 00-.694-.266L14.07 9.781a.748.748 0 01-.654.121 5.156 5.156 0 00-2.833 0 .746.746 0 01-.653-.121L7.302 7.81a.435.435 0 00-.688.269l-.675 3.652a5.36 5.36 0 00-1.539 3.76v.333c0 1.474.527 2.9 1.488 4.02l.032.038H.507z\"></path><path d=\"M9.213 16.843h1.52v-3.546h-1.29l-.23 3.546zm5.573 0h-1.52v-3.546h1.29l.23 3.546z\"></path></g>"
      },
      "ling": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"#144DFF\" fill-rule=\"evenodd\"><path d=\"M9.561 0.074a0.46 0.46 0 0 1 0.517 0.011l2.848 1.357a0.222 0.222 0 0 1-0.033 0.374C9.008 3.93 6.663 5.994 5.43 7.997c-0.798 1.296-2.264 4.83-0.937 8.02 1.375 3.301 4.49 4.493 6.797 4.493 1.743 0 2.927-0.522 4.13-1.334 3.262-2.204 3.638-6.503 1.21-9.46a10 10 0 0 1 2.2 2.902 6.5 6.5 0 0 0-0.72-1.664c-0.72-1.176-1.688-2.163-3.056-2.849-3.045-1.526-9.397-0.79-10.397 5.78 0.1-4.557 3.127-7.416 5.868-8.3a9.7 9.7 0 0 1 4.654-0.314c2.029-1.639 4.272-2.376 5.075-2.601a0.53 0.53 0 0 1 0.522 0.137c0.23 0.23 0.63 0.632 1.142 1.135h0.003c0.152 0.15 0.073 0.41-0.138 0.45-1.974 0.38-3.322 0.755-4.746 1.412 1.727 0.698 3.206 1.92 4.108 3.606a0.367 0.367 0 0 1-0.199 0.52l-1.207 0.437c1.061 1.8 1.334 4.006 0.813 6.266-0.884 3.843-3.845 6.562-7.626 7.209a9.5 9.5 0 0 1-1.756 0.157 0.37 0.37 0 0 1-0.363-0.341 0.36 0.36 0 0 1-0.043-0.245l0.231-1.295c-1.055-0.074-2.045-0.248-3.036-0.648C2.077 19.094 1.46 13.297 2.304 9.785 3.4 5.23 6.766 1.78 9.561 0.074\"></path></g>"
      },
      "liquid": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M12.028 8.546l-.008.005 3.03 5.25a3.94 3.94 0 01.643 2.162c0 .754-.212 1.46-.58 2.062l6.173-1.991L11.63 0 9.304 3.872l2.724 4.674zM6.837 24l4.85-4.053h-.013c-2.219 0-4.017-1.784-4.017-3.984 0-.794.235-1.534.64-2.156l2.865-4.976-2.381-4.087L2 16.034 6.83 24h.007zM13.737 19.382h-.001L8.222 24h8.182l4.148-6.769-6.815 2.151z\"></path></g>"
      },
      "kwaikat": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M20.42 19.311h3.418V1l-6.781 4.177-6.778-4.111.026 7.868h3.418l-.026-2.222 3.42 2.035 3.303-2.035v12.6z\"></path><path d=\"M3.064 10.734c2.784-2.07 6.942-2.394 9.941.907l.01.01.01.013 9.16 12.24h-3.84l-7.69-10.217c-1.63-1.737-3.891-1.689-5.515-.638-1.624 1.05-2.563 3.073-1.548 5.28 1.494 3.246 6.152 3.275 7.725.108l.032-.064 2.02 2.629c-2.98 3.968-9.329 3.926-12.165-.552-2.395-3.78-.926-7.645 1.86-9.716z\"></path></g>"
      },
      "sakana": {
        "vb": "0 0 24 24",
        "body": "<g><path d=\"M15.568 3.02c2.621-.149 5.368.572 7.88 1.323.455.136.642.493.511.962-.425 1.516-.763 3.077-1.34 4.545a17.1 17.1 0 0 1-6.447 7.982c-1.461.975-3.224 1.864-4.747 2.784-.774.431-1.528.91-2.313 1.32-.301.158-.741.006-.912-.278a.75.75 0 0 1-.082-.572c.126-.468 1.603-1.182 2.066-1.448l3.579-2.058c-1.09-1.631-2.457-2.584-4.184-3.438-.644 2.639-2.597 4.942-4.872 6.37q-.066.045-.135.084a.863.863 0 0 1-1.136-.295c-.141-.225.04-.672.253-.794 2.31-1.324 3.771-3.218 4.552-5.757-1.557-.467-3.522-.362-5.072.091-.833.244-1.463.574-2.23.953a.71.71 0 0 1-.8-.278c-.626-.937 1.02-1.5 1.699-1.763a10.94 10.94 0 0 1 6.684-.427c.16-1.959-.05-3.54-.89-5.333-.818.47-5.133 3.08-5.6 3.14A.73.73 0 0 1 1.5 9.98a.7.7 0 0 1-.263-.484.78.78 0 0 1 .181-.558c.297-.33 2.11-1.277 2.616-1.566 4.122-2.362 6.6-4.11 11.533-4.351M8.89 6.223c.921 1.992 1.411 4.3.989 6.484 2.027.813 3.96 2.242 5.13 4.107l.477-.309c2.955-2.1 4.873-4.56 6.052-8.024.332-.974.533-1.999.832-2.969-2.234-.589-4.6-1.284-6.955-1.063-2.413.164-4.356.675-6.525 1.774\" fill=\"#e10600\"></path></g>"
      },
      "inception": {
        "vb": "0 0 24 24",
        "body": "<g fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M14.767 1H7.884L1 7.883v6.884h6.884V7.883h6.883V1zM9.234 23h6.882L23 16.116V9.233h-6.884v6.883H9.234V23z\"></path></g>"
      }
    });

    /**
     * Curated Antigravity-style icon replacements for DSH's shared icon sprite
     * (`svg[data-dsh-icon-sprite]`). Every replacement uses clean `currentColor`
     * vector paths, inherits use-site sizing, and restores its original symbol
     * verbatim on toggle-off or plugin disposal.
     */
    const ANTIGRAVITY_ICON_GLYPHS = Object.freeze({
      'new-chat-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3.25V12.75"/><path d="M3.25 8H12.75"/></svg>`,
      'plugin-pinwheel-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><rect x="2.25" y="2.25" width="4.5" height="4.5" rx="1.1"/><rect x="2.25" y="9.25" width="4.5" height="4.5" rx="1.1"/><rect x="9.25" y="9.25" width="4.5" height="4.5" rx="1.1"/><rect x="9.75" y="2" width="4.2" height="4.2" rx="1" transform="rotate(14 11.85 4.1)"/></svg>`,
      'apps-add-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><rect x="2.4" y="2.4" width="4.3" height="4.3" rx="1.1"/><rect x="9.3" y="2.4" width="4.3" height="4.3" rx="1.1"/><rect x="2.4" y="9.3" width="4.3" height="4.3" rx="1.1"/><path d="M11.45 9.5V13.5"/><path d="M9.45 11.5H13.45"/></svg>`,
      'apps-add-compact-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><rect x="2.4" y="2.4" width="4.3" height="4.3" rx="1.1"/><rect x="9.3" y="2.4" width="4.3" height="4.3" rx="1.1"/><rect x="2.4" y="9.3" width="4.3" height="4.3" rx="1.1"/><path d="M11.45 9.5V13.5"/><path d="M9.45 11.5H13.45"/></svg>`,
      'ellipsis-outline': () =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="3.5" r="1.15"/><circle cx="8" cy="8" r="1.15"/><circle cx="8" cy="12.5" r="1.15"/></svg>`,
      'flat-list-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="M5.25 6H10.75"/><path d="M5.25 8.5H10.75"/><path d="M5.25 11H8.25"/></svg>`,
      'clock-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.85"/><path d="M8 4.8V8.15L10.35 9.55"/></svg>`,
      'panel-left-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2.5" width="12" height="11" rx="2"/><path d="M5.75 2.5V13.5"/><rect x="2.6" y="3.1" width="2.75" height="9.8" rx="1" fill="currentColor" stroke="none"/></svg>`,
      'folder-close': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4.5C2 3.67 2.67 3 3.5 3H6.15C6.55 3 6.93 3.16 7.2 3.45L8.2 4.5H12.5C13.33 4.5 14 5.17 14 6V11.5C14 12.33 13.33 13 12.5 13H3.5C2.67 13 2 12.33 2 11.5V4.5Z"/></svg>`,
      'folder-open': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4.5C2 3.67 2.67 3 3.5 3H6.15C6.55 3 6.93 3.16 7.2 3.45L8.2 4.5H12.5C13.33 4.5 14 5.17 14 6V11.5C14 12.33 13.33 13 12.5 13H3.5C2.67 13 2 12.33 2 11.5V4.5Z"/></svg>`,
      'folder-open-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4.5C2 3.67 2.67 3 3.5 3H6.15C6.55 3 6.93 3.16 7.2 3.45L8.2 4.5H12.5C13.33 4.5 14 5.17 14 6V11.5C14 12.33 13.33 13 12.5 13H3.5C2.67 13 2 12.33 2 11.5V4.5Z"/></svg>`,
      'project-add-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 12.75H3.5C2.67 12.75 2 12.08 2 11.25V4.5C2 3.67 2.67 3 3.5 3H6.15C6.55 3 6.93 3.16 7.2 3.45L8.2 4.5H12.5C13.33 4.5 14 5.17 14 6V8"/><path d="M12 9.5V13.75"/><path d="M9.875 11.625H14.125"/></svg>`,
      'search-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.2" cy="7.2" r="4.6"/><path d="M10.65 10.65L13.75 13.75"/></svg>`,
      'sliders-two-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 5H13.5"/><path d="M2.5 11H13.5"/><circle cx="5.5" cy="5" r="1.5" fill="var(--dsw-specific-sidebar-fill, #fafafa)"/><circle cx="10.5" cy="11" r="1.5" fill="var(--dsw-specific-sidebar-fill, #fafafa)"/></svg>`,
      'settings-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="2.2"/><path d="M12.95 8C12.95 7.72 12.93 7.45 12.88 7.18L14.2 6.15L12.95 4L11.4 4.62C10.97 4.28 10.48 4 9.95 3.82L9.7 2.2H7.2L6.95 3.82C6.42 4 5.93 4.28 5.5 4.62L3.95 4L2.7 6.15L4.02 7.18C3.97 7.45 3.95 7.72 3.95 8C3.95 8.28 3.97 8.55 4.02 8.82L2.7 9.85L3.95 12L5.5 11.38C5.93 11.72 6.42 12 6.95 12.18L7.2 13.8H9.7L9.95 12.18C10.48 12 10.97 11.72 11.4 11.38L12.95 12L14.2 9.85L12.88 8.82C12.93 8.55 12.95 8.28 12.95 8Z"/></svg>`,
      'shield-outline': (sw) =>
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.1L13 4.1V7.7C13 10.8 10.85 13.15 8 14C5.15 13.15 3 10.8 3 7.7V4.1L8 2.1Z"/></svg>`,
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
      '--dsw-alias-label-deep-diving': { light: '#646873', dark: '#989ca8' },
      '--dsw-alias-label-deep-diving-shimmer': { light: '#141418', dark: '#f4f4f8' },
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

    const MAIN_CONTENT = "[data-conversation-content][data-conversation-variant='main']";
    const NATIVE_COMPOSER = "[data-slot='conversation.composer.bar'][data-plugin='@deepseek-ai/dsh-client-ui-conversation']"
      + ":not([data-conversation-variant='embedded'] *)";

    // The native status dock follows the input card. Exclude nested conversations and the welcome tray.
    const MAIN_COMPOSER_BAR = `:root[data-ag-theme='1'][data-ag-composer='1'] ${MAIN_CONTENT}[data-content-phase='active'] `
      + `${NATIVE_COMPOSER} > :has(> [data-composer-card] + [data-composer-dock])`;

    // The picker is a single seat. Its menu portal carries the same supplier marker.
    const MODEL_OWNER = "[data-plugin='@deepseek-ai/dsh-client-ui-model-selection']";
    const MODEL_SEAT = "[data-slot='conversation.input.model']";
    const MODEL_BUTTON = `${MODEL_SEAT}${MODEL_OWNER} > div > button[aria-haspopup='menu']`;
    const MODEL_MENU = `[data-document-portal]${MODEL_OWNER} > [data-model-menu]`;
    const MODEL_LIST = `${MODEL_MENU}:not([class*='_settingsMenu']) > [class*='_groups']`;
    const MODEL_ROW = `${MODEL_LIST} button[role='menuitemradio']`;
    const MODEL_CELL = `${MODEL_MENU} > button[role='menuitem']`;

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
  --ag-composer-tray-bg: #f6f6f7;
  --ag-composer-tray-border: rgba(0, 0, 0, 0.068);
  --ag-composer-inner-border: rgba(0, 0, 0, 0.08);
  --ag-composer-halo: #f6f6f7;
  --ag-ice: rgb(83 143 199 / 55%);
  --ag-flakes: #7eabd3;
  --ag-snowcap: linear-gradient(#e6f4ff, #cde5fb 4px, #b1d1ef 11px, transparent 16px);
  --ag-composer-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.08),
    0 0 0 4px var(--ag-composer-halo),
    0 0 0 5px #ededf0,
    0 2px 10px rgba(0, 0, 0, 0.03);
  --ag-composer-shadow-focus:
    0 0 0 1px rgba(24, 24, 27, 0.20),
    0 0 0 4px #f3f3f6,
    0 0 0 5px #e5e5ea,
    0 4px 16px rgba(0, 0, 0, 0.05);
  --ag-composer-hero-shadow:
    0 0 0 1px var(--ag-composer-inner-border),
    0 2px 8px rgba(0, 0, 0, 0.025);
  --ag-composer-hero-shadow-focus:
    0 0 0 1px rgba(24, 24, 27, 0.20),
    0 4px 14px rgba(0, 0, 0, 0.045);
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
  --ag-send-disabled-bg: #e5e6eb;
  --ag-send-disabled-fg: #a2a5b0;
  --ag-stop-bg: #f1f1f1;
  --ag-stop-hover: #e5e6ea;
  --ag-stop-fg: #de5555;
  --ag-stop-fg-hover: #cf4545;
  --ag-top-brand-fg: #3f3f46;
  --ag-remove-bg: #ffffff;
  --ag-remove-hover-bg: #f3f3f6;
  --ag-remove-fg: #3f3f46;
  --ag-remove-hover-fg: #111113;
  --ag-remove-shadow: 0 1.5px 4px rgba(0, 0, 0, 0.14), 0 0 0 0.5px rgba(0, 0, 0, 0.05);
  --ag-remove-hover-shadow: 0 2px 5px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.08);
  --ag-rail-dot: #d4d5da;
  --ag-code-border: rgba(0, 0, 0, 0.065);
  --ag-tab-strip-bg: #fafafa;
  --ag-tab-active-bg: #ffffff;
  --ag-pill-bg: #f3f3f5;
  --ag-pill-hover: #e9e9ed;
  --ag-switch-off-bg: #c6c8d1;
  --ag-md-body: #1f2024;
  --ag-inline-code-bg: #f1f2f4;
  --ag-inline-code-fg: #1d1e22;
  --ag-quote-bg: #f7f7f9;
  --ag-quote-bar: #c6c8d2;
  --ag-table-head-bg: #f6f6f8;
  --ag-table-row-hover: rgba(24, 24, 27, 0.025);
  --ag-arch-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M32 6.5C36.6 6.5 40.3 10.2 43.7 18.6L55.4 48.2C57.1 52.5 55.6 56.5 51.9 56.5C48.7 56.5 46.7 54.1 45.1 50.6C42.1 44.2 37.8 39.2 32 39.2C26.2 39.2 21.9 44.2 18.9 50.6C17.3 54.1 15.3 56.5 12.1 56.5C8.4 56.5 6.9 52.5 8.6 48.2L20.3 18.6C23.7 10.2 27.4 6.5 32 6.5Z' fill='black'/%3E%3C/svg%3E");
  --ag-send-arrow-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 12.0V4.3'/%3E%3Cpath d='M4.8 7.35Q6.4 5.5 8 4.1Q9.6 5.5 11.2 7.35'/%3E%3C/svg%3E");
  --ag-views-more-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='black' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4.4 6.2L8 9.8L11.6 6.2'/%3E%3C/svg%3E");
  --ag-remove-x-mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='black' stroke-width='1.3' stroke-linecap='round'%3E%3Cpath d='M3.6 3.6L8.4 8.4M8.4 3.6L3.6 8.4'/%3E%3C/svg%3E");
}

/* Bundled SIL OFL Inter + JetBrains Mono as default UI/code stack (never overrides user Settings > Fonts) */
:root[data-ag-theme='1'][data-ag-fonts='1'] {
  --dsh-font-family-text-default: 'Antigravity Inter', 'Google Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei UI', 'Microsoft YaHei', sans-serif;
  --dsh-font-family-code-default: 'Antigravity Mono', 'Google Sans Code', 'JetBrains Mono', 'SF Mono', Consolas, 'PingFang SC', 'Microsoft YaHei UI', 'Microsoft YaHei', sans-serif;
}

:root[data-ag-theme='1'][data-ag-fonts='1'] body {
  font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
}

:root[data-ag-theme='1'] body[data-ds-dark-theme] {
  --ag-frame-border: rgba(255, 255, 255, 0.075);
  --ag-frame-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
  --ag-hairline: rgba(255, 255, 255, 0.07);
  --ag-new-btn-bg: #232327;
  --ag-new-btn-hover: #2c2c32;
  --ag-new-btn-border: rgba(255, 255, 255, 0.075);
  --ag-active-row-border: rgba(255, 255, 255, 0.06);
  --ag-composer-tray-bg: #161619;
  --ag-composer-tray-border: rgba(255, 255, 255, 0.085);
  --ag-composer-inner-border: rgba(255, 255, 255, 0.10);
  --ag-composer-halo: #161619;
  --ag-ice: rgb(159 210 251 / 42%);
  --ag-flakes: #ceeaff;
  --ag-snowcap: linear-gradient(#bcdcf6, #88b7dc 4px, #527ca0 11px, transparent 16px);
  --ag-composer-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.10),
    0 0 0 4px var(--ag-composer-halo),
    0 0 0 5px #252529,
    0 4px 16px rgba(0, 0, 0, 0.32);
  --ag-composer-shadow-focus:
    0 0 0 1px rgba(255, 255, 255, 0.22),
    0 0 0 4px #18181c,
    0 0 0 5px #2c2c32,
    0 6px 20px rgba(0, 0, 0, 0.42);
  --ag-composer-hero-shadow:
    0 0 0 1px var(--ag-composer-inner-border),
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
  --ag-send-disabled-bg: #2c2d34;
  --ag-send-disabled-fg: #666974;
  --ag-stop-bg: #2c2c32;
  --ag-stop-hover: #36363e;
  --ag-stop-fg: #ef5f5f;
  --ag-stop-fg-hover: #f87171;
  --ag-top-brand-fg: #d4d4d8;
  --ag-remove-bg: #32323a;
  --ag-remove-hover-bg: #3e3e48;
  --ag-remove-fg: #d4d6dc;
  --ag-remove-hover-fg: #ffffff;
  --ag-remove-shadow: 0 1.5px 5px rgba(0, 0, 0, 0.45), 0 0 0 0.5px rgba(255, 255, 255, 0.12);
  --ag-remove-hover-shadow: 0 2px 6px rgba(0, 0, 0, 0.52), 0 0 0 0.5px rgba(255, 255, 255, 0.18);
  --ag-rail-dot: #44464f;
  --ag-code-border: rgba(255, 255, 255, 0.08);
  --ag-tab-strip-bg: #17171a;
  --ag-tab-active-bg: #242429;
  --ag-pill-bg: #28282f;
  --ag-pill-hover: #32323a;
  --ag-switch-off-bg: #484a54;
  --ag-md-body: #e8e9ee;
  --ag-inline-code-bg: #282930;
  --ag-inline-code-fg: #ebecf2;
  --ag-quote-bg: #202025;
  --ag-quote-bar: #4a4d59;
  --ag-table-head-bg: #212227;
  --ag-table-row-hover: rgba(255, 255, 255, 0.03);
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

/* ── 1b. Antigravity Top Titlebar Session Header & Hover View Tabs ──────── */
/* Lift the Conversation title, inline hover-reveal view tabs, and right actions
   into the single 40px #FAFAFA / #131313 top shell strip, while the rounded
   white workspace card below stays completely clean on all 4 corners.
   IMPORTANT (Windows Electron): NEVER set -webkit-app-region: drag on header or
   _titleRow — AppFrame's .frame::before already owns window drag before
   .sidebarCol in DOM order, whereas a drag region inside .centerCol would
   override .toggle / .newSession no-drag hit-testing when sidebar collapses! */
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol']:has(> [class*='_mainPanel']:not([data-global-panel])) {
  overflow: visible;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1']:not([data-windows-titlebar]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol']:has(> [class*='_mainPanel']:not([data-global-panel])) {
  padding-top: 0;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) {
  background: transparent;
  border: none;
  box-shadow: none;
  border-radius: 0;
  overflow: visible;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] {
  background: transparent;
  overflow: visible;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 0;
  box-sizing: border-box;
  height: var(--dsh-windows-titlebar-height, 40px);
  min-height: var(--dsh-windows-titlebar-height, 40px);
  padding: 0 6px;
  border-bottom: none;
  background: transparent;
  position: relative;
  z-index: 20;
  container-type: inline-size;
}

/* On Windows desktop (outside fullscreen), lift header into the 40px caption
   strip and offset its box via margin-inline-start (NOT padding) so it NEVER
   overlaps the fixed top-left [A] [toggle] [+] or Windows App/Edit menu bar. */
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  margin-top: calc(-1 * var(--dsh-windows-titlebar-height, 40px));
  margin-inline-start: max(0px, calc(222px - var(--dsh-windows-sidebar-width, 260px)));
  padding-inline-end: 6px;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer])[data-sidebar-collapsed] > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  margin-inline-start: 252px;
}

/* Without cleanBrand (no A mark at left:12px), Windows controls end 32px earlier */
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-ag-clean-brand='0'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  margin-inline-start: max(0px, calc(190px - var(--dsh-windows-sidebar-width, 260px)));
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-ag-clean-brand='0'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer])[data-sidebar-collapsed] > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  margin-inline-start: 220px;
}

/* Optional hide of Windows top-left "Application / Edit" caption menu bar:
   reclaims horizontal titlebar room cleanly while keeping [A] [toggle] [+] unobstructed. */
:root[data-ag-theme='1'][data-ag-hide-win-menu='1'][data-windows-titlebar] body > div[data-windows-menu] {
  display: none !important;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-ag-hide-win-menu='1'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  margin-inline-start: max(0px, calc(84px - var(--dsh-windows-sidebar-width, 260px)));
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-ag-hide-win-menu='1'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer])[data-sidebar-collapsed] > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  margin-inline-start: 112px;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-ag-hide-win-menu='1'][data-ag-clean-brand='0'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  margin-inline-start: max(0px, calc(52px - var(--dsh-windows-sidebar-width, 260px)));
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-ag-hide-win-menu='1'][data-ag-clean-brand='0'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer])[data-sidebar-collapsed] > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  margin-inline-start: 80px;
}

/* Clear the native Windows — □ × caption overlay when rightbar is closed */
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer])[data-rightbar-collapsed] > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
  padding-inline-end: 146px;
}

/* Flatten _titleRow into header's single flex row so _tabs sits cleanly between
   _titleCluster (left) and _headerUtilities / _headerCorner (right). */
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_titleRow'] {
  display: contents;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_headerLeading'] {
  order: 5;
  flex: none;
  height: var(--dsh-windows-titlebar-height, 40px);
  align-items: center;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_titleCluster'] {
  order: 10;
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  padding: 0 12px 0 4px;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_headerUtilities'] {
  order: 30;
  flex: none;
  margin-left: 6px;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_headerCorner'] {
  order: 40;
  flex: none;
  margin-left: 6px;
  margin-right: 0;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag]:not(:has([class*='_titleCluster'])) [class*='_headerCorner'] {
  margin-left: auto;
}

/* Interactive controls in the lifted Windows titlebar opt out of window drag,
   leaving the empty middle strip cleanly draggable via AppFrame's .frame::before. */
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'][data-windows-titlebar]:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] :is(button, a, [role='button'], [role='tab'], [class*='_headerLeading'], [class*='_headerActions'], [class*='_headerUtilities'], [class*='_headerCorner'], [class*='_tabs']) {
  -webkit-app-region: no-drag;
}

/* Inline hover-reveal view tabs (Conversation / Trajectory / Context / Team):
   seated inside the 40px top bar right beside the trailing utilities, hidden at
   rest for a pure Antigravity titlebar and fading in smoothly on hover, focus,
   open overflow menu, or while viewing a non-default tab. */
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs'] {
  order: 20;
  grid-column: auto;
  flex: 0 1 auto;
  width: auto;
  min-width: 0;
  height: var(--dsh-windows-titlebar-height, 40px);
  display: inline-flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: 6px;
  margin: 0;
  padding: 0 4px 0 12px;
  background: transparent;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs'] > * {
  opacity: 0;
  transform: translateX(4px);
  pointer-events: none;
  transition: opacity 150ms ease, transform 150ms ease;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag]:hover [class*='_tabs'] > *,
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs']:hover > *,
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs']:focus-within > *,
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs']:has([aria-expanded='true']) > *,
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs']:has([role='tab']:not(:first-child)[aria-selected='true']) > * {
  opacity: 1;
  transform: translateX(0);
  pointer-events: auto;
}

@media (hover: none) {
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs'] > * {
    opacity: 1;
    transform: none;
    pointer-events: auto;
  }
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [data-conversation-tabs] {
  display: inline-flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 4px;
  min-height: 0;
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [data-conversation-tabs] [role='tab'] {
  --dsh-tab-hit-inline: 6px;
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  height: 26px;
  margin: 0;
  padding: 3px 6px 4px;
  font-size: 12.5px;
  line-height: 18px;
  border-radius: 6px;
  transition: color 120ms ease, background-color 120ms ease;
}

@media (hover: hover) {
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [data-conversation-tabs] [role='tab']:hover {
    color: var(--dsw-alias-label-primary);
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [data-conversation-tabs] [role='tab'][aria-selected='true'] {
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [data-conversation-tabs] [role='tab'][aria-selected='true']::after {
  background: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_viewsMore'] {
  margin-top: 0;
}

/* Distinct downward chevron on the left view-tabs overflow button so it
   never visually collides with the right conversation context-menu vertical dots. */
:root[data-ag-theme='1'][data-ag-icons='1'] button[class*='_viewsMore'] > svg {
  display: none;
}

:root[data-ag-theme='1'][data-ag-icons='1'] button[class*='_viewsMore']::before {
  content: '';
  display: block;
  width: 13px;
  height: 13px;
  background-color: currentColor;
  -webkit-mask: var(--ag-views-more-mask) center / 13px 13px no-repeat;
  mask: var(--ag-views-more-mask) center / 13px 13px no-repeat;
}

/* Synchronized 250..263px tight sidebar visual override (active only when store
   sidebar width sits below DSH's 264px clamp floor on expanded desktop frames). */
:root[data-ag-theme='1'][data-ag-sidebar-tight='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-sidebar-collapsed]) {
  --dsh-windows-sidebar-width: var(--ag-sidebar-tight-width) !important;
  grid-template-columns: var(--ag-sidebar-tight-tracks) !important;
}

:root[data-ag-theme='1'][data-ag-sidebar-tight='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-sidebar-collapsed]) > [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) {
  width: var(--ag-sidebar-tight-width) !important;
}

:root[data-ag-theme='1'][data-ag-sidebar-tight='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-sidebar-collapsed]) > [class*='_handle'][data-side='sidebar'] {
  left: var(--ag-sidebar-tight-width) !important;
}

/* Conversation body becomes a pure rounded workspace card cleanly below the titlebar */
:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] [data-conversation-content][data-conversation-variant='main'] {
  background: var(--dsw-alias-bg-base);
  border: 1px solid var(--ag-frame-border);
  border-radius: 14px;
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

:root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1']:not([data-windows-titlebar]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]):not([data-rightbar-fullscreen]):not([data-rightbar-collapsed]) [data-sidebar-right-panel]:not([data-sidebar-right-panel='fullscreen']) {
  padding-top: 40px;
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
  :root[data-ag-theme='1'][data-ag-framed='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel'],
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] [data-conversation-content][data-conversation-variant='main'] {
    border-radius: 0;
    border: none;
    box-shadow: none;
  }
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] {
    display: grid;
    height: auto;
    margin-top: 0;
    margin-inline-start: 0;
    padding: 8px 16px 0;
  }
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_titleRow'] {
    display: flex;
  }
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs'] {
    grid-column: 1 / -1;
    height: auto;
    padding: 6px 0 0;
  }
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs'] > * {
    opacity: 1;
    transform: none;
    pointer-events: auto;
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
/* Scope expanded-sidebar rules to the direct SidebarRoot inside [data-slot='sidebar']
   so nested Menu._root wrappers (e.g. More launcher) never leak padding into the 56px rail. */
:root[data-ag-theme='1'][data-ag-top-header='1']:not([data-windows-titlebar]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) {
  padding-top: 0;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1']:not([data-fullscreen]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) {
  padding-top: 0;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] {
  height: 40px;
  padding: 0 2px 0 6px;
}

:root[data-ag-theme='1'][data-windows-titlebar] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] {
  height: 30px;
  padding: 0 2px 0 0;
}

/* On Windows desktop with top-header mode, collapse the redundant sub-titlebar
   row height so "+ New Session" sits flush with the rounded workspace card, and
   seat the arched Antigravity "A" mark at the top-left of the 40px titlebar
   (before [toggle] [+] App Edit), keeping [toggle] stationary across collapse. */
:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] {
  height: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  overflow: visible;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='0']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] [class*='_brand'] {
  display: none;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]):not(:has([data-sidebar-drawer])) {
  --dsh-windows-menu-start: 78px;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]):not(:has([data-sidebar-drawer])):has([data-sidebar-collapsed]) {
  --dsh-windows-menu-start: 112px;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] [class*='_brand'] {
  position: fixed;
  top: calc((var(--dsh-windows-titlebar-height, 40px) - 28px) / 2);
  left: 12px;
  width: 28px;
  height: 28px;
  padding: 0;
  margin: 0;
  z-index: 30;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  color: var(--ag-top-brand-fg);
  -webkit-app-region: no-drag;
}

@media (hover: hover) {
  :root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] button[class*='_brand']:hover {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] [class*='_brandName'] {
  display: none;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] [class*='_brandIdentity'],
:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_logoRow'] [class*='_brandMark'] {
  transform: none;
  gap: 0;
}

/* Keep the arched A mark seated at top-left even when sidebar collapses (when
   SidebarRoot unmounts .brand), so [toggle] never shifts horizontally on click. */
:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame'][data-sidebar-collapsed]:not([data-sidebar-drawer])::after {
  content: '';
  position: fixed;
  top: calc((var(--dsh-windows-titlebar-height, 40px) - 28px) / 2);
  left: 12px;
  width: 28px;
  height: 28px;
  z-index: 25;
  pointer-events: none;
  background-color: var(--ag-top-brand-fg);
  -webkit-mask: var(--ag-arch-mask) center / 19px 19px no-repeat;
  mask: var(--ag-arch-mask) center / 19px 19px no-repeat;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root'] [class*='_toggle'] {
  left: 44px;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1'][data-ag-clean-brand='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root'][class*='_collapsed'] button[class*='_newSession'] {
  left: 78px;
}

:root[data-ag-theme='1'][data-windows-titlebar][data-ag-top-header='1']:not([data-fullscreen]) [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_newSessionRow'] {
  margin-top: 2px;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] [class*='_brandIdentity'] {
  gap: 6px;
}

/* "+ New Session" button: compact left-aligned soft muted pill bar */
:root[data-ag-theme='1'] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_newSessionRow'] {
  margin: 2px 3px 6px;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) button[class*='_newSession'] {
  height: 33px;
  padding: 0 10px;
  justify-content: flex-start;
  border-radius: 8px;
  border: 1px solid var(--ag-new-btn-border);
  background: var(--ag-new-btn-bg);
  color: var(--dsw-alias-label-primary);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 20px;
  box-shadow: none;
}

@media (hover: hover) {
  :root[data-ag-theme='1'] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) button[class*='_newSession']:hover {
    background: var(--ag-new-btn-hover);
  }
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_newSessionContent'] {
  justify-content: flex-start;
  gap: 8px;
}

/* Global nav rows (Automation, Plugins, etc.) — preserve trailing room for unpin action */
:root[data-ag-theme='1'] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_panelEntry'] {
  border-radius: 8px;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_panelRow'] {
  min-height: 30px;
  padding-block: 4px;
  padding-inline-start: 9px;
  border-radius: 8px;
  font-size: 13.5px;
  line-height: 20px;
  gap: 8px;
}

:root[data-ag-theme='1'] [class*='_sidebarCol'] > [data-slot='sidebar'] > [class*='_root']:not([class*='_collapsed']) [class*='_panelEntryActive'] {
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

/* Workspace & Session rows (excluding empty-list placeholder; no bg transition so Light/Dark switches stay instant) */
:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key]:not([data-row-key='empty']) {
  height: 30px;
  border-radius: 8px;
}

/* Neutral folder icons & softer project names */
:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key^='workspace:'] [class*='_folderActive'],
:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key^='workspace:'] [class*='_folder'] {
  color: var(--dsw-alias-label-tertiary);
}

:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key^='workspace:'] [class*='_title'] {
  font-size: 13px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}

:root[data-ag-theme='1'] [data-sidebar-list-area] [data-row-key^='session:'] [class*='_title'] {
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

/* ── 3. Conversation Header & Breadcrumb Typography ─────────────────────── */
:root[data-ag-theme='1'] [data-conversation-region] header[data-window-drag],
:root[data-ag-theme='1'] [class*='_mainPanel'] header[data-window-drag] {
  border-bottom-color: var(--ag-hairline);
}

:root[data-ag-theme='1'] [class*='_mainPanel'] header[data-window-drag] [class*='_crumb'] {
  font-size: 13px;
  font-weight: 500;
}

:root[data-ag-theme='1'] [class*='_mainPanel'] header[data-window-drag] [class*='_crumbCurrent'] {
  max-width: 440px;
}

:root[data-ag-theme='1'] [class*='_mainPanel'] header[data-window-drag] [class*='_crumbSep'] {
  color: var(--dsw-alias-label-caption);
}

/* ── 4. Welcome / Empty Hero State ──────────────────────────────────────── */
:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-home-whale] {
  display: none;
}

:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-phase='hero'] [class*='_headline'],
:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-content-phase='hero'] [class*='_headline'] {
  flex-direction: column;
  row-gap: 16px;
  margin-bottom: 0;
  font-size: 24px;
  line-height: 32px;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-phase='hero'] [class*='_previewBadge'],
:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-content-phase='hero'] [class*='_previewBadge'] {
  display: none;
}

:root[data-ag-theme='1']:not([data-ag-clean-brand='1']) [data-phase='hero'] [class*='_previewBadge'],
:root[data-ag-theme='1']:not([data-ag-clean-brand='1']) [data-content-phase='hero'] [class*='_previewBadge'] {
  background: var(--ag-pill-bg);
  color: var(--dsw-alias-label-tertiary);
  border-color: var(--dsw-alias-border-l2);
  font-size: 11px;
  line-height: 16px;
  padding: 1px 7px;
}

/* Bottom-docked Antigravity Hero layout: greeting centered vertically in the
   open white canvas, four-sided nested composer tray resting near the bottom. */
:root[data-ag-theme='1'][data-ag-composer='1'] [data-phase='hero'] [data-conversation-scroll],
:root[data-ag-theme='1'][data-ag-composer='1'] [data-content-phase='hero'] [data-conversation-scroll] {
  justify-content: flex-start;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-phase='hero'] [data-composer-seat],
:root[data-ag-theme='1'][data-ag-composer='1'] [data-content-phase='hero'] [data-composer-seat] {
  flex: 1 1 auto;
  min-height: 100%;
  justify-content: flex-end;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [class*='_composerHero'] {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 0;
  padding-bottom: 20px;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [class*='_composerHero'] > [class*='_root']:has([class*='_headline']) {
  flex: 1 1 auto;
  height: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-bottom: 28px;
}

/* True 4-sided nested outer tray around the white Hero input card:
   top block = _heroWorkspaceRow, bottom cradle = InputBar ._root._hero. */
:root[data-ag-theme='1'][data-ag-composer='1'] [class*='_composerHero'] > [class*='_heroWorkspaceRow'] {
  box-sizing: border-box;
  width: calc(100% - 2 * var(--dsh-composer-side-clearance));
  max-width: var(--dsh-composer-card-max-width);
  margin: 0 auto 6px;
  padding: 6px 12px;
  border-radius: 14px;
  background: var(--ag-composer-tray-bg);
  border: 1px solid var(--ag-composer-tray-border);
  gap: 4px;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [class*='_composerHero'] > [class*='_heroWorkspaceRow']:not(:has(+ [data-slot='conversation.input.dock'] > [data-slot-item] > *, + [data-slot='conversation.input.dock'] > [data-slot-error])) {
  margin-bottom: 0;
  padding: 4px 10px 3px;
  border-radius: 22px 22px 0 0;
  border-bottom: none;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [class*='_composerHero'] > [class*='_heroWorkspaceRow']:not(:has(+ [data-slot='conversation.input.dock'] > [data-slot-item] > *, + [data-slot='conversation.input.dock'] > [data-slot-error])) ~ [data-slot='conversation.composer.bar'] [class*='_root'][class*='_hero'] {
  box-sizing: border-box;
  width: calc(100% - 2 * var(--dsh-composer-side-clearance));
  max-width: var(--dsh-composer-card-max-width);
  margin: 0 auto;
  padding: 2px 4px 4px;
  border-radius: 0 0 22px 22px;
  background: var(--ag-composer-tray-bg);
  border: 1px solid var(--ag-composer-tray-border);
  border-top: none;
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

/* Sleek compact Hero composer card height matching Antigravity (~82px card) */
:root[data-ag-theme='1'][data-ag-composer='1'] [class*='_composerHero'] [data-composer-card] [data-composer-input] {
  min-height: 30px;
}

/* ── 5. Signature Antigravity Double-Bezel Composer & Toolbar Order ─────── */
:root[data-ag-theme='1'] [data-composer-card] {
  position: relative;
  z-index: 1;
  border-radius: 18px;
  padding-top: 6px;
  gap: 4px;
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

/* The 5px outer ring extends 1px past the dock's 4px padding. Leave 2px visible on both sides. */
${MAIN_COMPOSER_BAR} {
  padding-bottom: 2px;
}

${MAIN_COMPOSER_BAR} > [data-composer-dock] {
  margin-top: 3px;
}

:root[data-ag-theme='1'] [data-composer-card] [data-composer-input] {
  min-height: 30px;
  padding: 4px 10px 0 15px;
}

:root[data-ag-theme='1'] [data-composer-card] [data-composer-placeholder] {
  inset: 4px 10px auto 15px;
  color: var(--dsw-alias-label-caption);
}

/* Compact Antigravity image attachment strip with subtle hairline separator & floating remove pill */
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] > [class*='_rail'] {
  margin: 0 12px 2px;
  padding: 0 0 7px;
  border-bottom: 1px solid var(--ag-hairline);
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [role='group'][class*='_rail'] {
  align-items: center;
  gap: 8px;
  padding: 7px 7px 1px 1px;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_item']:has([class*='_imageItem']) {
  height: 36px;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_imageItem'],
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_thumbnail'] {
  width: 36px;
  height: 36px;
  border-radius: 8px;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_thumbnail'] {
  border: 1px solid var(--ag-code-border);
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_imageItem'] button[class*='_remove'] {
  top: -5px;
  right: -5px;
  width: 16px;
  height: 16px;
  opacity: 1;
  border: none;
  background: var(--ag-remove-bg);
  color: var(--ag-remove-fg);
  box-shadow: var(--ag-remove-shadow);
  transition: background-color 110ms ease, color 110ms ease, box-shadow 110ms ease;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_imageItem'] button[class*='_remove'] > svg {
  display: none;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_imageItem'] button[class*='_remove']::before {
  content: '';
  display: block;
  width: 12px;
  height: 12px;
  background-color: currentColor;
  -webkit-mask: var(--ag-remove-x-mask) center / contain no-repeat;
  mask: var(--ag-remove-x-mask) center / contain no-repeat;
}

@media (hover: hover) {
  :root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_imageItem'] button[class*='_remove']:hover {
    background: var(--ag-remove-hover-bg);
    color: var(--ag-remove-hover-fg);
    box-shadow: var(--ag-remove-hover-shadow);
  }
}

:root[data-ag-theme='1'] [data-composer-card] > [class*='_row'] {
  padding: 2px 10px 8px 10px;
  gap: 6px;
}

:root[data-ag-theme='1'] [data-composer-card] [class*='_tools'],
:root[data-ag-theme='1'] [data-composer-card] [class*='_modes'],
:root[data-ag-theme='1'] [data-composer-card] [class*='_trailing'],
:root[data-ag-theme='1'] [data-composer-card] [class*='_standardControls'] {
  gap: 6px;
}

/* Antigravity toolbar order:
   LEFT:  [+] -> Model selector -> left plugins -> Plan
   RIGHT: right plugins -> Permission mode -> voice/activity -> Send / Stop */
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) {
  justify-content: flex-start;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) > [class*='_tools']:not([hidden]),
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) > [class*='_tools']:not([hidden]) > [class*='_modes'],
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) > [class*='_trailing'],
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) > [class*='_trailing'] > [class*='_standardControls']:not([hidden]) {
  display: contents;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row'] [hidden] {
  display: none !important;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive']))::after {
  content: '';
  flex: 1 1 8px;
  order: 50;
  min-width: 8px;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) button[class*='_add'] {
  order: 10;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) ${MODEL_SEAT}${MODEL_OWNER} > :not([data-slot-item]),
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) ${MODEL_SEAT} > [data-slot-item]${MODEL_OWNER} > * {
  order: 20;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [data-slot='conversation.input.left'] > :not([data-slot-item]),
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [data-slot='conversation.input.left'] > [data-slot-item] > * {
  order: 30;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [data-slot='conversation.input.plan'] > :not([data-slot-item]),
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [data-slot='conversation.input.plan'] > [data-slot-item] > * {
  order: 35;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [data-slot='conversation.input.right'] > :not([data-slot-item]),
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [data-slot='conversation.input.right'] > [data-slot-item] > * {
  order: 60;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [data-slot='conversation.input.permission'] > :not([data-slot-item]),
:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [data-slot='conversation.input.permission'] > [data-slot-item] > * {
  order: 70;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) [class*='_activity'] {
  order: 80;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) button[class*='_primary'] {
  order: 90;
}

:root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] > [class*='_row']:not(:has([class*='_trailingActive'])) button[class*='_primary']:has(> svg > rect) {
  order: 95;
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

/* Keep right chevron room on native selects. The model seat is styled separately. */
:root[data-ag-theme='1'] [data-composer-card] button[class*='_trigger']:not(${MODEL_SEAT} button) {
  height: 28px;
  border-radius: 8px;
  padding-inline: 8px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
  transition: background-color 120ms ease, color 120ms ease;
}

:root[data-ag-theme='1'] [data-composer-card] select[class*='_select']:not(${MODEL_SEAT} select) {
  height: 28px;
  border-radius: 8px;
  padding: 0 20px 0 8px;
  font-size: 12.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
  transition: background-color 120ms ease, color 120ms ease;
}

@media (hover: hover) {
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_trigger']:not(${MODEL_SEAT} button):hover:not(:disabled),
  :root[data-ag-theme='1'] [data-composer-card] select[class*='_select']:not(${MODEL_SEAT} select):hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}

/* Permission trigger: flat ghost at rest, soft pill on hover/open */
:root[data-ag-theme='1'] [data-composer-card] [data-slot='conversation.input.permission'] button[class*='_trigger'] {
  background: transparent;
  padding: 0 8px 0 9px;
}

:root[data-ag-theme='1'] [data-composer-card] [data-slot='conversation.input.permission'] button[class*='_trigger'][aria-expanded='true'] {
  background: var(--ag-pill-bg);
  color: var(--dsw-alias-label-primary);
}

@media (hover: hover) {
  :root[data-ag-theme='1'] [data-composer-card] [data-slot='conversation.input.permission'] button[class*='_trigger']:hover:not(:disabled) {
    background: var(--ag-pill-hover);
  }
}

/* High-contrast monochrome Antigravity Send & Coral-Red Stop controls */
:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary'] {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  background: var(--ag-send-bg);
  color: var(--ag-send-fg);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
  transition: background-color 120ms ease, transform 100ms ease, opacity 120ms ease;
}

/* Compact soft-curved upward send arrow (leaves sending spinner, stop, and retry intact) */
:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:not([data-sending]):not(:has(> svg > rect)):not(:has(> svg > use)) > svg {
  display: none;
}

:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:not([data-sending]):not(:has(> svg > rect)):not(:has(> svg > use))::before {
  content: '';
  display: block;
  width: 16px;
  height: 16px;
  background-color: currentColor;
  -webkit-mask: var(--ag-send-arrow-mask) center / 16px 16px no-repeat;
  mask: var(--ag-send-arrow-mask) center / 16px 16px no-repeat;
}

@media (hover: hover) {
  :root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:hover:not(:disabled):not(:has(> svg > rect)) {
    background: var(--ag-send-hover);
  }
}

:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:active:not(:disabled) {
  transform: scale(0.95);
}

:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:disabled:not([data-sending]):not(:has(> svg > rect)) {
  opacity: 1;
  background: var(--ag-send-disabled-bg);
  color: var(--ag-send-disabled-fg);
  box-shadow: none;
}

/* Stop control during active runs: soft gray circle + pixel-snapped 10x10 coral-red square */
:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:has(> svg > rect) {
  background: var(--ag-stop-bg);
  color: var(--ag-stop-fg);
  box-shadow: none;
}

:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:has(> svg > rect) > svg {
  display: none;
}

:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:has(> svg > rect)::before {
  content: '';
  display: block;
  width: 10px;
  height: 10px;
  border-radius: 1.5px;
  background: var(--ag-stop-fg);
  box-sizing: border-box;
  flex: none;
}

@media (hover: hover) {
  :root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:has(> svg > rect):hover:not(:disabled) {
    background: var(--ag-stop-hover);
  }
  :root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:has(> svg > rect):hover:not(:disabled)::before {
    background: var(--ag-stop-fg-hover);
  }
}

:root[data-ag-theme='1'][data-ag-mono-send='1'] [data-composer-card] button[class*='_primary']:has(> svg > rect):disabled {
  opacity: 0.45;
  cursor: default;
}

/* ── 6. Floating White User Message Bubble (exclude inline Tooltip._bubble!) ─ */
:root[data-ag-theme='1'] [data-chat-flow] [class*='_bubble']:not([class*='_bubbleWidth']):not([role='tooltip']) {
  border-radius: 16px;
  padding: 10px 16px;
  background: var(--dsw-specific-bubble);
  box-shadow: var(--ag-bubble-shadow);
}

/* ── 7. Circular Dot Turn Navigator Rail ────────────────────────────────── */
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
:root[data-ag-theme='1'] [data-menu-material='translucent']:not([data-model-menu]),
:root[data-ag-theme='1'] [data-menu-backing],
:root[data-ag-theme='1'] [data-menu-popup]:not([data-model-menu]),
:root[data-ag-theme='1'] ${MODEL_MENU} {
  border-radius: 14px;
}

:root[data-ag-theme='1'] [data-menu-material='translucent']:not([data-model-menu]),
:root[data-ag-theme='1'] [data-menu-popup]:not([data-model-menu]),
:root[data-ag-theme='1'] ${MODEL_MENU} {
  box-shadow: var(--ag-popup-shadow);
}

:root[data-ag-theme='1'] [data-menu-popup]:not([data-model-menu]) {
  padding: 5px;
}

:root[data-ag-theme='1'] [data-menu-material='translucent']:not([data-model-menu]) [role='menuitem'],
:root[data-ag-theme='1'] [data-menu-popup]:not([data-model-menu]) [role='menuitem'] {
  border-radius: 8px;
}

/* Keep the native compact trigger, focus handling, anchors and menu extensions. */
:root[data-ag-theme='1'] ${MODEL_BUTTON} {
  border-radius: 9px;
  padding-inline: 7px 5px;
  gap: 5px;
  font-size: 12.5px;
  font-weight: 500;
}

:root[data-ag-theme='1'] ${MODEL_BUTTON}:not(:disabled)[aria-expanded='true'] {
  background: var(--ag-pill-bg);
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'] ${MODEL_MENU} {
  padding: 6px;
  min-width: min(300px, calc(100vw - 24px));
}

:root[data-ag-theme='1'] ${MODEL_MENU}[class*='_settingsMenu'] {
  width: min(300px, calc(100vw - 24px));
}

/* Root menu grows with host/plugin labels up to the native cap; detail panes keep the fixed width. */
:root[data-ag-theme='1'] ${MODEL_MENU}[class*='_settingsMenu'][role='menu'] {
  width: fit-content;
  min-width: min(300px, calc(100vw - 24px));
  max-width: min(420px, calc(100vw - 24px), calc(100% - 12px));
}

/* Keep the root, model, effort, and detail panes aligned above the left-hand
   trigger using DSH 0.4's position-area model (mixing anchor() left/right insets
   into position-area: top span-left overflows the placement area and falls back
   to the top-of-viewport --dsh-model-tall / --dsh-model-viewport rules). */
@position-try --ag-model-tall {
  position-area: span-all span-right;
  margin: max(12px, var(--dsh-frame-overlay-top, 12px)) 12px 12px 0;
  align-self: safe start;
  max-height: min(360px, calc(100dvh - 12px - max(12px, var(--dsh-frame-overlay-top, 12px))));
}

:root[data-ag-theme='1'][data-ag-composer='1'] ${MODEL_MENU} {
  position-area: top span-right;
  margin: max(12px, var(--dsh-frame-overlay-top, 12px)) 12px 8px 0;
  justify-self: safe start;
  position-try-fallbacks: flip-inline, flip-block, flip-block flip-inline, --ag-model-tall, --dsh-model-viewport;
}

:root[data-ag-theme='1'] ${MODEL_CELL},
:root[data-ag-theme='1'] ${MODEL_ROW} {
  border-radius: 9px;
  padding-inline: 10px;
  min-height: 36px;
}

:root[data-ag-theme='1'] ${MODEL_MENU} > [class*='_searchRow'] {
  margin: 1px 1px 5px;
  padding: 3px;
  border-radius: 9px;
  background: var(--ag-pill-bg);
}

:root[data-ag-theme='1'] ${MODEL_ROW}[aria-checked='true']:not(:disabled) {
  background: var(--ag-pill-bg);
}

:root[data-ag-theme='1'] ${MODEL_ROW}[aria-checked='true']:not(:disabled) > [class*='_check'] {
  color: var(--dsw-alias-state-business-primary);
}

:root[data-ag-theme='1'] ${MODEL_ROW}:not(:disabled):is([data-highlighted], :focus-visible),
:root[data-ag-theme='1'] ${MODEL_CELL}:focus-visible {
  background: var(--ag-pill-hover);
}

:root[data-ag-theme='1'] ${MODEL_MENU} > [class*='_searchRow']:focus-within,
:root[data-ag-theme='1'] ${MODEL_ROW}:focus-visible,
:root[data-ag-theme='1'] ${MODEL_CELL}:focus-visible {
  box-shadow: inset 0 0 0 1px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
}

@media (hover: hover) {
  :root[data-ag-theme='1'] ${MODEL_BUTTON}:hover:not(:disabled),
  :root[data-ag-theme='1'] ${MODEL_CELL}:hover:not(:disabled),
  :root[data-ag-theme='1'] ${MODEL_ROW}:not([class*='_modelOption']):hover:not(:disabled) {
    background: var(--ag-pill-hover);
  }
}

:root[data-ag-theme='1'] [data-dockkit-host='dock'] [class*='_tabStrip'] {
  background: var(--ag-tab-strip-bg);
  border-bottom: 1px solid var(--ag-hairline);
  padding-bottom: 6px;
}

/* Paint the active tab's hairline inside its 28px border-box so .stripTabs'
   overflow clipping never slices off straight edges and leaves corner crescents. */
:root[data-ag-theme='1'] [data-dockkit-tab][aria-selected='true']:not([data-dockkit-tab-quiet]) {
  background: var(--ag-tab-active-bg);
  box-shadow: inset 0 0 0 1px var(--dsw-alias-border-l2);
}

/* Reserve the trailing close-button slot on closable tabs so short and medium
   titles never collide with the close control, hover never shifts widths,
   single-character labels stay compact, and long filenames stay capped. */
:root[data-ag-theme='1'] [data-dockkit-tab]:not([data-dockkit-tab-quiet]):has([data-dockkit-tab-close]) {
  min-width: 36px;
  max-width: 170px;
  padding-inline-end: 28px;
}

/* Absorb duplicate trailing padding on custom titles that pad their label span
   to dodge DockKit's overlaid close button when this theme is inactive. */
:root[data-ag-theme='1'] [data-dockkit-tab]:not([data-dockkit-tab-quiet]):has([data-dockkit-tab-close]) [data-dockkit-tab-title] span[style*='padding-right: 30px'],
:root[data-ag-theme='1'] [data-dockkit-tab]:not([data-dockkit-tab-quiet]):has([data-dockkit-tab-close]) [data-dockkit-tab-title] span[style*='padding-right:30px'] {
  padding-right: 0 !important;
}

/* Remove DockKit's unconditional edge fade on non-overflowing titles; only fade
   the trailing 16px when the title genuinely overflows its box. */
:root[data-ag-theme='1'] [data-dockkit-strip] [data-dockkit-tab] [data-dockkit-tab-title],
:root[data-ag-theme='1'] [data-dockkit-float-title] [data-dockkit-tab-title] {
  -webkit-mask-image: none;
  mask-image: none;
}

:root[data-ag-theme='1'] [data-dockkit-strip] [data-dockkit-tab] [data-dockkit-tab-title][data-ag-tab-overflow='1'],
:root[data-ag-theme='1'] [data-dockkit-float-title] [data-dockkit-tab-title][data-ag-tab-overflow='1'] {
  -webkit-mask-image: linear-gradient(to right, black calc(100% - 16px), transparent);
  mask-image: linear-gradient(to right, black calc(100% - 16px), transparent);
}

/* ── 9. Running Motion, Antigravity Markdown, Code Blocks & Model Icons ─── */
/* Anti-gravity floating arched "A" replacing the default blue whale
   during live turns, paired with neutral graphite/silver TextShimmer tokens. */
@keyframes ag-running-float {
  0%, 100% {
    transform: translateY(1.2px) scale(0.97);
    opacity: 0.78;
  }
  50% {
    transform: translateY(-1.8px) scale(1.03);
    opacity: 1;
  }
}

:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-chat-running] [class*='_runningIcon'] {
  overflow: visible;
  contain: layout style;
  align-items: center;
  justify-content: center;
}

:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-chat-running] [class*='_runningIcon'] > * {
  display: none !important;
}

:root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-chat-running] [class*='_runningIcon']::before {
  content: '';
  display: block;
  width: 100%;
  height: 100%;
  background-color: currentColor;
  -webkit-mask: var(--ag-arch-mask) center / 92% 92% no-repeat;
  mask: var(--ag-arch-mask) center / 92% 92% no-repeat;
  animation: ag-running-float 2.1s ease-in-out infinite;
  will-change: transform, opacity;
}

/* Antigravity Markdown reading rhythm (compact headings, soft inline code pills,
   calm callout blockquotes, crisp tables, sticky-safe code block cards). */
:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] {
  color: var(--ag-md-body);
  line-height: 1.68;
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] h1 {
  font-size: 1.35em;
  line-height: 1.35;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin: 22px 0 10px;
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] h2 {
  font-size: 1.18em;
  line-height: 1.4;
  font-weight: 600;
  letter-spacing: -0.018em;
  margin: 20px 0 10px;
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] h3 {
  font-size: 1.06em;
  line-height: 1.45;
  font-weight: 600;
  letter-spacing: -0.012em;
  margin: 16px 0 8px;
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] h4 {
  font-size: 1em;
  line-height: 1.5;
  font-weight: 600;
  margin: 14px 0 6px;
  color: var(--dsw-alias-label-primary);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] > :first-child {
  margin-top: 0;
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] p {
  margin: 10px 0;
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] :where(ul, ol) {
  margin: 10px 0;
  padding-left: 20px;
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] li:not(:first-child) {
  margin-top: 5px;
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] li::marker {
  color: var(--dsw-alias-label-tertiary);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] hr {
  margin: 20px 0;
  height: 1px;
  background: var(--ag-hairline);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] blockquote {
  margin: 12px 0;
  padding: 8px 14px;
  border-left: 2.5px solid var(--ag-quote-bar);
  border-radius: 0 8px 8px 0;
  background: var(--ag-quote-bg);
  color: var(--dsw-alias-label-secondary);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] blockquote > :first-child {
  margin-top: 0;
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] blockquote > :last-child {
  margin-bottom: 0;
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] table {
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid var(--ag-code-border);
  border-radius: 8px;
  overflow: hidden;
  font-size: 0.93em;
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] thead th {
  background: var(--ag-table-head-bg);
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  padding: 7px 12px;
  border-bottom: 1px solid var(--ag-code-border);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] tbody td {
  padding: 7px 12px;
  border-bottom: 0.5px solid var(--ag-hairline);
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] tbody tr:last-child td {
  border-bottom: none;
}

@media (hover: hover) {
  :root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] tbody tr:hover td {
    background: var(--ag-table-row-hover);
  }
}

:root[data-ag-theme='1'][data-ag-markdown='1'] [data-chat-flow] [class*='_markdown'] :not(pre) > code {
  background: var(--ag-inline-code-bg);
  color: var(--ag-inline-code-fg);
  border: none;
  border-radius: 5px;
  padding: 1px 5.5px;
  font-size: 0.855em !important;
  line-height: 1.5;
}

:root[data-ag-theme='1']:not([data-ag-markdown='1']) [data-chat-flow] code:not(pre code) {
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

[data-plugin-config] .ag-theme-settings {
  padding: 4px 0;
  border-bottom: none;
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
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  white-space: nowrap;
}

.ag-theme-switch:disabled {
  opacity: 0.5;
  cursor: default;
}

.ag-theme-motion-heading {
  margin: 8px 0 0;
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}

@media (prefers-reduced-motion: reduce) {
  :root[data-ag-theme='1'][data-ag-clean-brand='1'] [data-chat-running] [class*='_runningIcon']::before {
    animation: none;
  }
  :root[data-ag-theme='1'] [data-composer-card],
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_add'],
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_trigger']:not(${MODEL_SEAT} button),
  :root[data-ag-theme='1'] [data-composer-card] select[class*='_select']:not(${MODEL_SEAT} select),
  :root[data-ag-theme='1'] [data-composer-card] button[class*='_primary'],
  :root[data-ag-theme='1'][data-ag-composer='1'] [data-composer-card] [data-slot='conversation.input.attachments'] [class*='_imageItem'] button[class*='_remove'],
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [class*='_tabs'] > *,
  :root[data-ag-theme='1'][data-ag-framed='1'][data-ag-top-header='1'] [data-slot='root'] > [class*='_frame']:not([data-sidebar-drawer]) > [class*='_centerCol'] > [class*='_mainPanel']:not([data-global-panel]) [data-phase] header[data-window-drag] [data-conversation-tabs] [role='tab'],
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
        const prefs = { ...DEFAULT_PREFS };
        for (const key of Object.keys(prefs)) {
          if (typeof parsed[key] === 'boolean') prefs[key] = parsed[key];
        }
        return prefs;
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
      const keys = Object.keys(DEFAULT_PREFS);
      return {
        get() {
          return current;
        },
        set(patch) {
          const next = { ...current, ...patch };
          if (keys.every((k) => next[k] === current[k])) return;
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
      root.setAttribute('data-ag-top-header', prefs.topTitlebarHeader ? '1' : '0');
      root.setAttribute('data-ag-hide-win-menu', prefs.hideWindowsMenu ? '1' : '0');
      root.setAttribute('data-ag-compact-sidebar', prefs.compactSidebar ? '1' : '0');
      root.setAttribute('data-ag-composer', prefs.antigravityComposer ? '1' : '0');
      root.setAttribute('data-ag-model-icons', prefs.modelBrandIcons ? '1' : '0');
      root.setAttribute('data-ag-icons', prefs.antigravityIcons ? '1' : '0');
      root.setAttribute('data-ag-fonts', prefs.antigravityFonts ? '1' : '0');
      root.setAttribute('data-ag-markdown', prefs.antigravityMarkdown ? '1' : '0');
      root.setAttribute('data-ag-dot-rail', prefs.dotRail ? '1' : '0');
      root.setAttribute('data-ag-mono-send', prefs.monoSend ? '1' : '0');
      root.setAttribute('data-ag-motion-enabled', prefs.motionEnabled ? '1' : '0');
    }

    function clearRootAttributes() {
      if (typeof document === 'undefined') return;
      const root = document.documentElement;
      root.removeAttribute('data-ag-theme');
      root.removeAttribute('data-ag-clean-brand');
      root.removeAttribute('data-ag-framed');
      root.removeAttribute('data-ag-top-header');
      root.removeAttribute('data-ag-hide-win-menu');
      root.removeAttribute('data-ag-compact-sidebar');
      root.removeAttribute('data-ag-composer');
      root.removeAttribute('data-ag-model-icons');
      root.removeAttribute('data-ag-icons');
      root.removeAttribute('data-ag-fonts');
      root.removeAttribute('data-ag-markdown');
      root.removeAttribute('data-ag-dot-rail');
      root.removeAttribute('data-ag-mono-send');
      root.removeAttribute('data-ag-motion-enabled');
      root.removeAttribute(SIDEBAR_TIGHT_ATTR);
      root.style?.removeProperty?.('--ag-sidebar-tight-width');
      root.style?.removeProperty?.('--ag-sidebar-tight-tracks');
    }

    /**
     * Clamp a sidebar width into the Antigravity [250, 420] contract range.
     */
    function clampSidebarWidth(px) {
      if (typeof px !== 'number' || !Number.isFinite(px)) return null;
      return Math.min(SIDEBAR_MAX_WIDTH, Math.max(SIDEBAR_MIN_WIDTH, Math.round(px)));
    }

    function readRememberedSidebarWidth() {
      if (typeof window === 'undefined' || !window.localStorage) return null;
      try {
        const raw = window.localStorage.getItem(SIDEBAR_WIDTH_STORAGE_KEY);
        if (raw === null || raw === '') return null;
        return clampSidebarWidth(Number(raw));
      } catch {
        return null;
      }
    }

    function writeRememberedSidebarWidth(width) {
      const clamped = clampSidebarWidth(width);
      if (clamped === null || typeof window === 'undefined' || !window.localStorage) return;
      try {
        window.localStorage.setItem(SIDEBAR_WIDTH_STORAGE_KEY, String(clamped));
      } catch {
        // Ignore storage failures in restricted contexts.
      }
    }

    function readCoreSavedSidebarWidth() {
      if (typeof window === 'undefined' || !window.localStorage) return null;
      try {
        const raw = window.localStorage.getItem(CORE_LAYOUT_WIDTHS_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return null;
        const width = parsed.sidebar;
        return typeof width === 'number' && Number.isFinite(width) ? width : null;
      } catch {
        return null;
      }
    }

    function resolveInitialSidebarTarget() {
      const remembered = readRememberedSidebarWidth();
      if (remembered !== null) return remembered;
      const coreSaved = readCoreSavedSidebarWidth();
      if (
        coreSaved === null
        || coreSaved <= 0
        || coreSaved === CORE_SIDEBAR_MIN_WIDTH
        || coreSaved === CORE_SIDEBAR_DEFAULT_WIDTH
      ) {
        return SIDEBAR_DEFAULT_WIDTH;
      }
      return clampSidebarWidth(coreSaved) ?? SIDEBAR_DEFAULT_WIDTH;
    }

    function clearTightSidebarVisuals() {
      if (typeof document === 'undefined' || !document.documentElement) return;
      const root = document.documentElement;
      root.removeAttribute(SIDEBAR_TIGHT_ATTR);
      root.style?.removeProperty?.('--ag-sidebar-tight-width');
      root.style?.removeProperty?.('--ag-sidebar-tight-tracks');
    }

    function findLayoutStoreInstance(ctx) {
      if (!ctx?.slots || typeof ctx.slots.entries !== 'function') return null;
      let entries;
      try {
        entries = ctx.slots.entries('root');
      } catch {
        return null;
      }
      if (!Array.isArray(entries)) return null;
      for (const entry of entries) {
        if (!entry?.store || typeof entry.store.create !== 'function') continue;
        let instance;
        try {
          instance = entry.store.create();
        } catch {
          continue;
        }
        if (
          instance
          && typeof instance.getSnapshot === 'function'
          && typeof instance.subscribe === 'function'
          && instance.store && typeof instance.store.update === 'function'
          && instance.actions
          && typeof instance.actions.setSidebar === 'function'
          && typeof instance.actions.toggleSidebar === 'function'
          && typeof instance.getSnapshot()?.layoutInfo?.sidebar === 'number'
        ) {
          return instance;
        }
      }
      return null;
    }

    /**
     * Runtime sidebar width policy lowering DSH's 280/264px defaults to 250px
     * while preserving collapse/reload memory without modifying core files or
     * hard-depending on `layout`. Synchronously publishes tight-width CSS vars
     * from store snapshots (zero MutationObserver / rAF lag) and scopes drag
     * offset compensation strictly to `[data-side='sidebar']`.
     */
    function installSidebarWidthPolicy(ctx) {
      let attached = false;
      let teardownInstance = () => {};
      let unsubRootSlot = () => {};

      const attach = (instance) => {
        if (attached) return;
        attached = true;

        const { actions, store } = instance;
        const originalSetSidebar = actions.setSidebar;
        const originalToggleSidebar = actions.toggleSidebar;

        let lastExpandedWidth = resolveInitialSidebarTarget();
        writeRememberedSidebarWidth(lastExpandedWidth);

        let sidebarDragOffset = 0;
        let offsetResetTimer = null;

        const clearOffsetResetTimer = () => {
          if (offsetResetTimer !== null) {
            clearTimeout(offsetResetTimer);
            offsetResetTimer = null;
          }
        };

        const applyWidth = (width) => {
          const clamped = clampSidebarWidth(width);
          if (clamped === null) return null;
          lastExpandedWidth = clamped;
          writeRememberedSidebarWidth(clamped);
          store.update((draft) => {
            if (!draft?.layoutInfo) return;
            draft.layoutInfo.rightbarInstant = false;
            draft.layoutInfo.sidebar = clamped;
          });
          return clamped;
        };

        const syncTightVisuals = () => {
          const layout = instance.getSnapshot()?.layoutInfo;
          if (!layout || typeof layout.sidebar !== 'number') {
            clearTightSidebarVisuals();
            return;
          }
          if (layout.sidebar > 0) {
            const clamped = clampSidebarWidth(layout.sidebar);
            if (clamped !== null) {
              lastExpandedWidth = clamped;
              writeRememberedSidebarWidth(clamped);
            }
          }
          if (typeof document === 'undefined' || !document.documentElement) return;
          const root = document.documentElement;
          const viewport = typeof layout.viewportWidth === 'number' && Number.isFinite(layout.viewportWidth)
            ? layout.viewportWidth
            : (typeof window !== 'undefined' && typeof window.innerWidth === 'number' ? window.innerWidth : 1280);
          const windowsTitlebar = typeof root.hasAttribute === 'function' && root.hasAttribute('data-windows-titlebar');
          const folded = typeof window !== 'undefined'
            && typeof window.matchMedia === 'function'
            && Boolean(window.matchMedia('(device-posture: folded) and (orientation: landscape)')?.matches)
            && viewport >= CORE_DRAWER_BREAKPOINT;
          const drawer = viewport < CORE_DRAWER_BREAKPOINT && !windowsTitlebar;
          const narrow = viewport < CORE_NARROW_BREAKPOINT;
          const collapsed = narrow ? !layout.narrowExpanded : layout.sidebar === 0;
          const isTight = !drawer && !collapsed && !folded
            && layout.sidebar >= SIDEBAR_MIN_WIDTH
            && layout.sidebar < CORE_SIDEBAR_MIN_WIDTH;

          if (!isTight) {
            clearTightSidebarVisuals();
            return;
          }

          const s = Math.round(layout.sidebar);
          const rbPref = layout.rightbar ?? viewport * CORE_RIGHTBAR_DEFAULT_RATIO;
          const avail = viewport - s - CORE_CENTER_MIN;
          const rbActive = Boolean(layout.rightbarTrack) && rbPref > 0 && avail >= CORE_RIGHTBAR_MIN;
          const rbMax = rbActive
            ? Math.min(Math.round(viewport * CORE_RIGHTBAR_MAX_RATIO), Math.max(CORE_RIGHTBAR_MIN, Math.round(rbPref)))
            : 0;
          const tracks = `${s}px minmax(${rbActive ? CORE_CENTER_MIN : 0}px, 1fr) minmax(0px, ${rbMax}px)`;
          root.setAttribute(SIDEBAR_TIGHT_ATTR, '1');
          root.style?.setProperty?.('--ag-sidebar-tight-width', `${s}px`);
          root.style?.setProperty?.('--ag-sidebar-tight-tracks', tracks);
        };

        const handleSetSidebar = (px) => {
          if (typeof px !== 'number' || !Number.isFinite(px)) return;
          applyWidth(px - sidebarDragOffset);
        };

        const handleToggleSidebar = () => {
          const layout = instance.getSnapshot()?.layoutInfo;
          if (!layout) {
            originalToggleSidebar();
            return;
          }
          if (layout.viewportWidth < CORE_NARROW_BREAKPOINT) {
            originalToggleSidebar();
            return;
          }
          if (layout.sidebar === 0) {
            const restored = readRememberedSidebarWidth() ?? lastExpandedWidth ?? SIDEBAR_DEFAULT_WIDTH;
            applyWidth(restored);
            return;
          }
          const clamped = clampSidebarWidth(layout.sidebar);
          if (clamped !== null) {
            lastExpandedWidth = clamped;
            writeRememberedSidebarWidth(clamped);
          }
          originalToggleSidebar();
        };

        actions.setSidebar = handleSetSidebar;
        actions.toggleSidebar = handleToggleSidebar;

        const onPointerDown = (event) => {
          if (!event || event.button !== 0) return;
          const target = event.target;
          const isSidebarHandle = Boolean(
            target
            && typeof target.closest === 'function'
            && target.closest("[data-side='sidebar']"),
          );
          clearOffsetResetTimer();
          if (!isSidebarHandle) {
            sidebarDragOffset = 0;
            return;
          }
          const current = instance.getSnapshot()?.layoutInfo?.sidebar;
          if (typeof current === 'number' && current >= SIDEBAR_MIN_WIDTH && current < CORE_SIDEBAR_MIN_WIDTH) {
            sidebarDragOffset = CORE_SIDEBAR_MIN_WIDTH - current;
          } else {
            sidebarDragOffset = 0;
          }
        };

        const scheduleOffsetReset = () => {
          if (sidebarDragOffset === 0) return;
          clearOffsetResetTimer();
          offsetResetTimer = setTimeout(() => {
            offsetResetTimer = null;
            sidebarDragOffset = 0;
          }, 0);
        };

        const hasWindowEvents = typeof window !== 'undefined'
          && typeof window.addEventListener === 'function'
          && typeof window.removeEventListener === 'function';
        if (hasWindowEvents) {
          window.addEventListener('pointerdown', onPointerDown, true);
          window.addEventListener('pointerup', scheduleOffsetReset, true);
          window.addEventListener('pointercancel', scheduleOffsetReset, true);
          window.addEventListener('blur', scheduleOffsetReset);
        }

        const unsubStore = instance.subscribe(() => {
          syncTightVisuals();
        });

        const initialSidebar = instance.getSnapshot()?.layoutInfo?.sidebar;
        if (typeof initialSidebar === 'number' && initialSidebar > 0 && initialSidebar !== lastExpandedWidth) {
          applyWidth(lastExpandedWidth);
        }
        syncTightVisuals();

        teardownInstance = () => {
          clearOffsetResetTimer();
          sidebarDragOffset = 0;
          if (hasWindowEvents) {
            window.removeEventListener('pointerdown', onPointerDown, true);
            window.removeEventListener('pointerup', scheduleOffsetReset, true);
            window.removeEventListener('pointercancel', scheduleOffsetReset, true);
            window.removeEventListener('blur', scheduleOffsetReset);
          }
          if (typeof unsubStore === 'function') unsubStore();
          if (actions.setSidebar === handleSetSidebar) actions.setSidebar = originalSetSidebar;
          if (actions.toggleSidebar === handleToggleSidebar) actions.toggleSidebar = originalToggleSidebar;
          clearTightSidebarVisuals();
        };
      };

      const tryAttach = () => {
        if (attached) return;
        const found = findLayoutStoreInstance(ctx);
        if (found) attach(found);
      };

      tryAttach();
      if (!attached && ctx?.slots && typeof ctx.slots.subscribe === 'function') {
        unsubRootSlot = ctx.slots.subscribe('root', () => {
          tryAttach();
        });
      }

      return () => {
        if (typeof unsubRootSlot === 'function') unsubRootSlot();
        teardownInstance();
      };
    }

    /**
     * Track real horizontal overflow on DockKit tab titles (`scrollWidth > clientWidth`)
     * without altering `pointer-events` or `overflow: hidden`, preserving inline rename
     * inputs, tooltips, and wheel scrolling on `.stripTabs`.
     */
    function installDockkitTabOverflowSync(doc = typeof document !== 'undefined' ? document : null) {
      if (!doc || typeof doc.querySelectorAll !== 'function') {
        const noop = () => {};
        noop.sync = () => {};
        return noop;
      }
      const view = doc.defaultView ?? (typeof window !== 'undefined' ? window : null);
      const observed = new Set();
      let disposed = false;
      let rafId = null;

      const syncTitle = (el) => {
        if (!el || typeof el.setAttribute !== 'function' || typeof el.removeAttribute !== 'function') return;
        const hasInput = typeof el.querySelector === 'function' && Boolean(el.querySelector('input'));
        const overflow = !hasInput && el.clientWidth > 0 && (el.scrollWidth - el.clientWidth > 1);
        if (overflow) {
          if (typeof el.getAttribute !== 'function' || el.getAttribute(TAB_OVERFLOW_ATTR) !== '1') {
            el.setAttribute(TAB_OVERFLOW_ATTR, '1');
          }
        } else if (typeof el.hasAttribute !== 'function' || el.hasAttribute(TAB_OVERFLOW_ATTR)) {
          el.removeAttribute(TAB_OVERFLOW_ATTR);
        }
      };

      const RO = view?.ResizeObserver ?? (typeof ResizeObserver !== 'undefined' ? ResizeObserver : null);
      const resizeObserver = typeof RO === 'function'
        ? new RO((entries) => {
          if (disposed) return;
          for (const entry of entries) syncTitle(entry.target);
        })
        : null;

      const syncAll = () => {
        if (disposed) return;
        const nodes = Array.from(doc.querySelectorAll('[data-dockkit-tab-title]'));
        const live = new Set(nodes);
        for (const el of observed) {
          if (!live.has(el)) {
            resizeObserver?.unobserve?.(el);
            observed.delete(el);
          }
        }
        for (const el of nodes) {
          if (!observed.has(el)) {
            observed.add(el);
            resizeObserver?.observe?.(el);
          }
          syncTitle(el);
        }
      };

      const scheduleSync = () => {
        if (disposed || rafId !== null) return;
        if (typeof view?.requestAnimationFrame === 'function') {
          rafId = view.requestAnimationFrame(() => {
            rafId = null;
            syncAll();
          });
        } else {
          syncAll();
        }
      };

      const isDockkitNode = (node) => {
        if (!node || node.nodeType !== 1) return false;
        if (typeof node.matches === 'function'
          && node.matches('[data-dockkit-strip], [data-dockkit-float-grip], [data-dockkit-tab-title]')) {
          return true;
        }
        return typeof node.querySelector === 'function' && Boolean(node.querySelector('[data-dockkit-tab-title]'));
      };

      let mutationObserver = null;
      const MO = view?.MutationObserver ?? (typeof MutationObserver !== 'undefined' ? MutationObserver : null);
      if (typeof MO === 'function' && doc.body) {
        mutationObserver = new MO((records) => {
          if (disposed) return;
          for (const rec of records) {
            const targetEl = rec.target?.nodeType === 1 ? rec.target : rec.target?.parentElement;
            if (targetEl?.closest?.('[data-dockkit-strip], [data-dockkit-float-grip]')) {
              scheduleSync();
              return;
            }
            if (rec.type !== 'childList' || targetEl?.closest?.('[data-chat-flow]')) continue;
            for (const node of rec.addedNodes ?? []) {
              if (isDockkitNode(node)) {
                scheduleSync();
                return;
              }
            }
            for (const node of rec.removedNodes ?? []) {
              if (isDockkitNode(node)) {
                scheduleSync();
                return;
              }
            }
          }
        });
        mutationObserver.observe(doc.body, { childList: true, subtree: true, characterData: true });
      }

      const onFontsDone = () => { scheduleSync(); };
      doc.fonts?.addEventListener?.('loadingdone', onFontsDone);
      if (doc.fonts?.ready && typeof doc.fonts.ready.then === 'function') {
        doc.fonts.ready.then(() => { if (!disposed) scheduleSync(); }).catch(() => {});
      }

      syncAll();

      const dispose = () => {
        disposed = true;
        if (rafId !== null && typeof view?.cancelAnimationFrame === 'function') {
          view.cancelAnimationFrame(rafId);
          rafId = null;
        }
        mutationObserver?.disconnect?.();
        resizeObserver?.disconnect?.();
        doc.fonts?.removeEventListener?.('loadingdone', onFontsDone);
        for (const el of observed) {
          if (typeof el.removeAttribute === 'function') el.removeAttribute(TAB_OVERFLOW_ATTR);
        }
        observed.clear();
        for (const el of doc.querySelectorAll(`[data-dockkit-tab-title][${TAB_OVERFLOW_ATTR}]`)) {
          if (typeof el.removeAttribute === 'function') el.removeAttribute(TAB_OVERFLOW_ATTR);
        }
      };
      dispose.sync = scheduleSync;
      return dispose;
    }

    /**
     * Resolve self-hosted SIL OFL font URLs served by index.js, honoring
     * document.baseURI so both Desktop (dsh-app://app/) and reverse-proxied Web
     * deployments load bundled fonts offline.
     */
    function resolveFontUrl(filename) {
      const rel = `dsh-antigravity-theme/fonts/${filename}`;
      try {
        if (typeof document !== 'undefined' && document.baseURI) {
          return new URL(rel, new URL('.', document.baseURI)).href;
        }
      } catch {
        // Fall through to root-relative URL.
      }
      return `/${rel}`;
    }

    function buildFontFaceCss() {
      const interUrl = resolveFontUrl('InterVariable.woff2');
      const monoUrl = resolveFontUrl('JetBrainsMonoVariable.woff2');
      const monoItalicUrl = resolveFontUrl('JetBrainsMonoItalicVariable.woff2');
      return [
        `@font-face{font-family:'Antigravity Inter';src:url("${interUrl}") format("woff2");font-weight:100 900;font-style:normal;font-display:swap;unicode-range:U+000D,U+0020-007E,U+00A0-017F,U+0192,U+01CD-01D4,U+01E2-01EB,U+01F4-01FF,U+0218-021B,U+0227,U+022F-0237,U+0245,U+0259,U+028C,U+02B0-02BC,U+02C6-02C7,U+02CD,U+02D8-02DD,U+02E1-02E3,U+0300-0304,U+0306-0313,U+0323-0328,U+0331,U+03A9,U+03C0,U+1D37-1D39,U+1D43-1D5B,U+1D9C-1DA0,U+1DBB,U+1E02-1EF3,U+2002-200B,U+2012-2015,U+2018-2022,U+2026,U+2030-203A,U+2044,U+2070-209C,U+20A0-20CF,U+2100-218F,U+2190-22FF,U+25A0-25FF;}`,
        `@font-face{font-family:'Antigravity Mono';src:url("${monoUrl}") format("woff2");font-weight:100 800;font-style:normal;font-display:swap;}`,
        `@font-face{font-family:'Antigravity Mono';src:url("${monoItalicUrl}") format("woff2");font-weight:100 800;font-style:italic;font-display:swap;}`,
      ].join('\n');
    }

    /** Prefer a model identity over its provider when routing through an aggregator. */
    function resolveModelBrand(model, provider) {
      const candidates = [];
      if (model && typeof model.id === 'string' && model.id) candidates.push(model.id);
      if (model && typeof model.name === 'string' && model.name && model.name !== model.id) candidates.push(model.name);
      for (const candidate of candidates) {
        for (const [pattern, brand] of MODEL_BRAND_RULES) {
          if (pattern.test(candidate)) return brand;
        }
      }
      // Fall back to direct official provider ids only when model text itself gave no hint.
      const provText = `${provider?.id ?? ''} ${provider?.name ?? ''}`.trim();
      if (provText) {
        for (const [pattern, brand] of MODEL_BRAND_RULES) {
          if (pattern.test(provText)) return brand;
        }
      }
      return null;
    }

    /** Restrict artwork to native chrome beside the winning label component. */
    function buildModelIconCss(groups, scheme, uid) {
      const byBrand = new Map();
      for (const group of groups) {
        for (const model of group.models) {
          const brand = resolveModelBrand(model, group);
          if (!brand || !MODEL_BRAND_ICONS[brand]) continue;
          if (!byBrand.has(brand)) byBrand.set(brand, []);
          byBrand.get(brand).push(`[data-provider-id="${CSS.escape(group.id)}"][data-model-id="${CSS.escape(model.id)}"]`);
        }
      }

      // A background SVG has its own document and cannot inherit currentColor.
      const color = THEME_TOKENS['--dsw-alias-label-primary'][scheme];
      const rules = [];
      for (const [brand, pairs] of byBrand) {
        const { vb, body } = MODEL_BRAND_ICONS[brand];
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" color="${color}" fill="none">${body.replaceAll('__UID__', uid)}</svg>`;
        const labels = `:is(${pairs.join(',')})`;
        const artwork = `--ag-model-icon-${brand}`;
        rules.push(`:root[data-ag-theme='1'][data-ag-model-icons='1'] {
  ${artwork}: url("data:image/svg+xml,${encodeURIComponent(svg)}");
}`);
        // The trigger owns a flex box; its pseudo-element is a dedicated icon
        // item, so neither the label text nor plugin-provided badges are boxed.
        rules.push(`:root[data-ag-theme='1'][data-ag-model-icons='1'] ${MODEL_BUTTON}:not([data-model-compact] *):has(> [class*='_triggerLabel'] > ${labels})::before {
  content: '';
  display: block;
  flex: 0 0 15px;
  inline-size: 15px;
  block-size: 15px;
  align-self: flex-start;
  margin-block-start: 5.5px;
  margin-inline-end: 1px;
  background-image: var(${artwork});
  background-position: center;
  background-repeat: no-repeat;
  background-size: 15px 15px;
  pointer-events: none;
}`);
        // The current-value cell is already a blockified flex item. Decorate
        // that chrome container; leave the plugin-owned inline label untouched.
        rules.push(`:root[data-ag-theme='1'][data-ag-model-icons='1'] ${MODEL_CELL}:has(> [class*='_cellValue'] > ${labels}) > [class*='_cellValue'] {
  box-sizing: border-box;
  padding-inline-end: 21px;
  background-image: var(${artwork});
  background-position: right calc(50% - 0.5px);
  background-repeat: no-repeat;
  background-size: 15px 15px;
}`);
        // List rows use the native block name wrapper for the same purpose.
        rules.push(`:root[data-ag-theme='1'][data-ag-model-icons='1'] ${MODEL_ROW}:has(> [class*='_optionCopy'] > [class*='_modelName'] > ${labels}) > [class*='_optionCopy'] > [class*='_modelName'] {
  box-sizing: border-box;
  padding-inline-start: 21px;
  background-image: var(${artwork});
  background-position: left calc(50% - 0.5px);
  background-repeat: no-repeat;
  background-size: 15px 15px;
}`);
      }
      if (byBrand.size > 0) {
        const mapped = Array.from(byBrand.values(), pairs => pairs.join(',')).join(',');
        // The 20px native line boxes and the odd-sized icon sit half a pixel
        // high in a 28px button; shift the entire decorated contents together.
        rules.push(`:root[data-ag-theme='1'][data-ag-model-icons='1'] ${MODEL_BUTTON}:not([data-model-compact] *):has(> [class*='_triggerLabel'] > :is(${mapped})) {
  padding-block-start: 1px;
}`);
      }
      return rules.join('\n');
    }

    /** Subscribe to the same catalog as the picker without contributing a label. */
    function ModelIconStyles({ useModelDirectory, useTheme }) {
      const groups = useModelDirectory(state => state.groups);
      const scheme = useTheme(state => state.active?.colorScheme === 'dark' ? 'dark' : 'light');
      const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
      const css = React.useMemo(() => buildModelIconCss(groups, scheme, uid), [groups, scheme, uid]);
      return css ? h('style', { 'data-ag-model-artwork': '' }, css) : null;
    }

    /**
     * Build a `<symbol>` element from clean inline SVG markup for DSH's shared
     * document icon sprite (`svg[data-dsh-icon-sprite]`).
     */
    function buildSpriteSymbol(id, svgMarkup) {
      if (typeof DOMParser === 'undefined' || typeof document === 'undefined') return null;
      const parsed = new DOMParser().parseFromString(svgMarkup, 'image/svg+xml');
      const root = parsed.documentElement;
      if (!root || root.localName !== 'svg') return null;
      const symbol = document.createElementNS(SVG_NS, 'symbol');
      for (const attr of Array.from(root.attributes)) {
        if (attr.name === 'xmlns' || attr.name === 'width' || attr.name === 'height') continue;
        symbol.setAttribute(attr.name, attr.value);
      }
      symbol.id = id;
      symbol.setAttribute('data-ag-symbol', '1');
      for (const child of Array.from(root.childNodes)) {
        symbol.appendChild(document.importNode(child, true));
      }
      return symbol;
    }

    /**
     * Manage reversible Antigravity icon replacements inside DSH's document icon
     * sprite. Snapshots original `<symbol>` nodes before replacing and restores
     * them verbatim whenever icons are disabled or the plugin unloads.
     */
    function createIconSpriteController() {
      const originals = new Map();
      const desired = new Map();
      const weights = [
        ['regular', 1.35],
        ['medium', 1.6],
      ];
      for (const [glyph, factory] of Object.entries(ANTIGRAVITY_ICON_GLYPHS)) {
        for (const [weight, sw] of weights) {
          desired.set(`dsw-icon-${glyph}-${weight}`, factory(sw));
        }
      }

      const findSprite = () => (typeof document === 'undefined' || typeof document.querySelector !== 'function'
        ? null
        : document.querySelector('svg[data-dsh-icon-sprite]'));

      const applyIcons = () => {
        const sprite = findSprite();
        if (!sprite) return;
        for (const [id, markup] of desired.entries()) {
          const existing = sprite.querySelector(`#${id}`);
          if (!existing || existing.getAttribute('data-ag-symbol') === '1') continue;
          if (!originals.has(id)) {
            originals.set(id, existing.cloneNode(true));
          }
          const replacement = buildSpriteSymbol(id, markup);
          if (replacement) existing.replaceWith(replacement);
        }
      };

      const restoreIcons = () => {
        const sprite = findSprite();
        if (!sprite) {
          originals.clear();
          return;
        }
        for (const [id, original] of originals.entries()) {
          const current = sprite.querySelector(`#${id}`);
          if (current && current.getAttribute('data-ag-symbol') === '1') {
            current.replaceWith(original.cloneNode(true));
          }
        }
        originals.clear();
      };

      return { applyIcons, restoreIcons, symbolCount: desired.size };
    }

    /**
     * Sculpted arched "A" emblem geometry matching Antigravity's brand mark:
     * solid primary ink in the sidebar, pearl-silver gradient on the hero canvas.
     */
    const ARCH_PATH =
      'M32 6.5C36.6 6.5 40.3 10.2 43.7 18.6L55.4 48.2C57.1 52.5 55.6 56.5 51.9 56.5C48.7 56.5 46.7 54.1 45.1 50.6C42.1 44.2 37.8 39.2 32 39.2C26.2 39.2 21.9 44.2 18.9 50.6C17.3 54.1 15.3 56.5 12.1 56.5C8.4 56.5 6.9 52.5 8.6 48.2L20.3 18.6C23.7 10.2 27.4 6.5 32 6.5Z';

    function SidebarBrandMark({ size = 24 }) {
      const px = Math.max(16, Math.round(size * 0.78));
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
          width: 64,
          height: 64,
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

    // A texture repeats vertically by exactly one tile per cycle, and horizontally as the card grows.
    const SNOW_PITCH = 80;

    /** Give each mask an intrinsic size, stretching only when CSS requests a different width. */
    function snowMask(width, height, artwork) {
      const svg = `<svg xmlns="${SVG_NS}" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none">${artwork}</svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    }

    /** Join two fixed snow slopes to a fluid center, with one pixel of overlap at each seam. */
    function snowRimMask() {
      // The 5px outer ring expands the 18px card radius to 23px. Meet the ripple horizontally at y=2.
      const tip = 'M4.2 15.6C11 7.5 22 2 34 2H36V11H18A23 23 0 0 0 4.2 15.6Z';
      const ripple = 'q12 0 21 1t25 0q14 .5 30 -1t27 -.3q9 -.7 28 .9t26 .4q5 -1 26 -.2t37 -.8'
        + 'q10 -1.5 26 -.6t32 .4q20 1.6 40 .8t33 .4q15 .4 28 -1q5 0 12 0';
      const left = snowMask(36, 19, `<path d="${tip}"/>`);
      const right = snowMask(36, 19, `<path transform="translate(36 0) scale(-1 1)" d="${tip}"/>`);
      const middle = snowMask(782, 19, `<path d="M0 2${ripple.repeat(2)}V11H0Z"/>`);
      return `${left} left top no-repeat, ${right} right top no-repeat, ${middle} center top / calc(100% - 70px) 19px no-repeat`;
    }

    /** Encode a fixed field of specks once, not a DOM node or timer per flake. */
    function snowLayer(width, duration, delay, points) {
      const dots = points.map(([x, y, r, opacity]) =>
        `<circle cx="${x}" cy="${y}" r="${r}" opacity="${opacity}"/>`).join('');
      return {
        maskImage: snowMask(width, SNOW_PITCH, dots),
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      };
    }

    const SNOW_LAYERS = [
      snowLayer(603, 5.9, -2.4, [
        [36, 15, .9, .44], [124, 68, 1, .55], [243, 31, .9, .5], [268, 57, .8, .42],
        [353, 12, 1.1, .48], [438, 46, .95, .5], [567, 70, .8, .54],
      ]),
      snowLayer(637, 4.65, -3.8, [
        [60, 49, 1.25, .62], [173, 9, 1.1, .67], [205, 64, 1.2, .55], [309, 40, 1.3, .66],
        [454, 19, 1.2, .68], [519, 73, 1.1, .64], [591, 33, 1.35, .57],
      ]),
      snowLayer(691, 3.85, -.7, [
        [95, 22, 1.55, .8], [226, 46, 1.4, .71], [387, 60, 1.6, .84],
        [471, 33, 1.35, .75], [621, 8, 1.5, .8],
      ]),
    ];

    // One original 192x104 alpha stamp, rotated for the opposite corner. No asset server needed.
    const FROST_MASK = 'data:image/webp;base64,UklGRvwIAABXRUJQVlA4TO8IAAAvv8AZED8AEIT/bhERA5I4Q0HbNlI9/qx3/xGIiAlIh6oaBGZZCxaChZzL2ofea9vO29q2ttbhBHqHE+CAZwBLWvlHBwikaK21P35F9H8CKNfWk0mSBFEGSCJ7j6SoffKJ3lcCZcDUj//uzGkLIvofcgOAjRvnX8DPAEdK6UOCSn0CwNQRAbo/CfAA7/5VPEJE/4PtI8KAsGQBhzwIj67ibNpFejELywOPQYLLJHxOnARZDkMgbcwZp+lSjK73v39OCKCDkI+G/UzCyKMPzg43BS4RuNwxwsXwzbZ0ZtxptOnIyCRU4af79WRXu590r4ShWwmJEo3ek4zje5AqxH0NYa9sd8JddOyOQPM1ExuJildUdaraz/eH3++nvYBx18KpxuiyMuqnU2ErRbtLMeE1oZpF+mq5fu7v/TcWojAuJTixCzV93E5q5luKDBkxMc5opFtE1UchcVUeELWLxj1ih0SzMMz5uQ8ApSFiJOssauKiLPY47ThSRAaG4JYkXRD8U4Uo3dlF3aoh87b2vEPinufj93dmpRkyCrFzc+qma5XH+byDnAhHRrKbe43RMDipxA71MLdC7ubT28fMFXfueP3eUcaMGFaqorJlsur15qtv4QhSBSIe6VGxDMTiru7iWujZBhRNMddtlmf+To6CSgQMq4qZeu/qfrM9YpAjoJJ0YQvD4NHz6D0lZFU+rJslHKeGjXN27rnO+iPmrVRuDO6L9m4uJyzACeAInFR30JNnd1EZSoPdvDdM7JNRY5y4T/D+/bx4fTbNBbGSNnVz8ROZkggnspigURCPJKMShvUSWtPWyabUt4+VOKexzV+RRARVVFi7+/+86C1YxoKIeQhnPK0yzk3+DBeuplEWvXLnnvdZVf77+Uypi3cWZvNu0zNOErFOOhClNer4firO7OpE5ixNQ/Xx/b6Rme+Q9nn+wlRztUmqSN986yeYKAAjYKQLjz4kUqPaX63ouIQh6ylNeWAjIwyhPxrnnMNvjQuWRq272vbrTAAHCFYgDnh4KI0a0VE4CzNXj40ea91NXI5NzD8eEyd/Q2haNqBufWufZyDYgDEBCBEghHvDooXARJarsPah8MVHd9zuM3Md0iGtW9+Y18I08wlP4aUnrzCkQfWOC47Klcg6jWxaerXzoQjskUKkxZTIjLfePk8sZS1GVusKfQg3QBgienUrem6yML3P8MeaaTjLHlFzUS0mrZzIBKtazBE4HkMMAfjZi/RuaLErU7c3bCivO5EbviFhaQzph8NzXr206JlA8GhkuKqLOQHrUYioibhsmfk4GfcY81yagAiQwYm1s2OiICDQ4Wj+4fGNyb2jfsxWqYdIut33fj8/lOaYgJVQfVy24RICnjRZEct0sTwaJXlxKwRXekYIgHv4wU/8CvOICZmkKQ95Iy+0yIQFYBCEkZWjIMoZjZBOr+kqpsGS9gP7pY2pEVFuM+G48VqAAG8UYiK86EE6MpUIswzsu3wclUIM2u/yPhES4RCRhgvI6mWABdMgwHfH7fjKny/o01Yft9gpo2Xfp91Y+f0Dw1Ky4OcVZyezlv/2EBAE1J9v0VUqk4mrPP03D2om9s+mD4Ek/HFVNo69dNJe+QcLskrsydcK4nP8yTMzz45J09L07Ypw1iwFySEKGAIyKFHWVcguotV68xCDGA4+Y/q3XxqHK7yjjcMBOBpzLcQQOlohB7HQM32rwyN9Y9hJDN/DU5siEwKwpvNWNy+MNHHWly1sR4a/JkbZlcivb4Lw3iOiMSojXPB6WOlzC+bBN5SWYT7g+1tmAUnllQXHxl9d4lKI+hqJDLUDwZ55nCFAel8+rtHOnJQ2mlgb3KqP/viGY4zwHW3d494HMfF9W9jE/7zaQwBjErNb1eDxt2WTC3RkpidGIhfGwZl0q74I4N67FPDogCWRBSx1u+U+y1D30oH8V54Ia4v6+YYAx8Tx54fkVlVHJHI2U7E9V/i6yVlX0gVwNNATOH44uuWUkXdZp7qP3Pd56Nt7chVH7wMQjy+cCdjT4K+I5sjaD3tb52HlIp3RRmkqr0KJAE+gcRcpFtDB7Y2Pd3dMj4teLsxLLUpgZrtUDROKUVhZQ+3g4VF6NTR7bdJ3WFxoKp21/WiUAJuRdMbz65nZEpVLwQXPN7p7hFeWZa3KTqWAGpIOXWpvLzUE6vtywry0Y/EyPPMTRa4h/XbdGS2978e5biKfseporAWglCgdoxeJZm1kZL0Q/w7wVAILyzX1AAK3KuGMIUmFCY9qTVJVr7NWm4uwADYqBQmg1JA5IGk8IgbE/EbLab0gqCKcBh59PJojGcmIRoLh13VXe+O1AjgcwtUHHjeX7lCxbuOSG2RLnLaYM6hFMFihET4kETfiBtdnigRkDCzcA4JaimeqIVNDb+CFdeZYgcAOPFrVEG4qWru6+Qj3KDdYm20LPLkBOJDHF6N1KtKFR0gxMh1xXeJLTpotp4F/DrkLD3FytnBU6hdGveTuR5qhY3d/5QdCIsTuRGTa/33AClirAiggRx+00eEkJsWiEHvlcgdra2nMtgHkCCpembpXbcJFSvc7zNbkF4j9TDjAcBRV91Dql2nXm2nLsiazjrBlEYlYRbT787rLWWdxtOm1ZVnFMpiamlv9HYjZmbJSqB4FQoikcoUK/WKBp5eJ3Jsnh9JFIiZe7iTAGxb7LgnLHaikupAYG+JGnq52UICoRIQzWhExuOWN2LHOECygiKeSIKICEbvT7gXGIMcNBhbAwFW/5VIHnIiEagg6TsSntIawE4/IIh1s8TmgpFBilAAPwIV8M+cNwAIQ0AEcjZuhM9mxLTcAKziAU63u9takEoFgci8S8TnFiygA7lHER8EJlhkCqJ5q5HdpC7CEBQOglVLJ+CizAxbgKGP0/K6X1srAMVVIqmeM0h2sN1h7AQhQSeTILfzyLM4aAZKFe/ttJ70wyxSCkE+yzopE6CNBFo4ixC/VW7xa57e8d098zmy8tIB8smXyOV5nz6nP4RcCvKWPs5/UaB/j0sQSn1yO+OziY/qqfI5/Un+8k/7X93/SAA==';
    const SNOW_ROOT = `:root[data-ag-theme='1'][data-ag-motion-enabled='1'] ${MAIN_CONTENT}`;
    const SNOW_CARD = `${SNOW_ROOT} ${NATIVE_COMPOSER} > * > [data-composer-card]`
      + ":not([class*='_cardWorkspaceTrigger']):has(> [data-composer-overlay] [data-ag-snow])";
    const SNOW_HERO = `${SNOW_ROOT}[data-content-phase='hero'] [class*='_composerHero']`;
    const COMPOSER_SNOW_CSS = `
      [data-ag-snow] { display: none; }
      @media (prefers-reduced-motion: no-preference) {
        /* The overlay is zero pixels high. Pin frost to the card, not the overlay or the editor. */
        ${SNOW_CARD}::before, ${SNOW_CARD}::after {
          content: '';
          position: absolute;
          z-index: -1;
          pointer-events: none;
          border-top-right-radius: inherit;
          background: var(--ag-ice);
          mask: url("${FROST_MASK}") center / 100% 100% no-repeat,
            radial-gradient(ellipse farthest-side at top right, rgb(0 0 0 / 23%), transparent);
        }
        ${SNOW_CARD}::before {
          top: 0;
          right: 0;
          width: min(128px, 35%);
          height: min(68px, 78%);
        }
        ${SNOW_CARD}::after {
          bottom: 0;
          left: 0;
          width: min(62px, 21%);
          height: min(34px, 44%);
          transform: rotate(180deg);
        }

        /* Seat hero snow on the outer welcome tray top edge, never inside it over the workspace row. */
        ${SNOW_HERO} { --ag-snow-display: none; }
        :root[data-ag-theme='1'][data-ag-motion-enabled='1'][data-ag-composer='1'] ${MAIN_CONTENT}[data-content-phase='hero'] [class*='_composerHero']:has(> [class*='_heroWorkspaceRow']):has([data-ag-snow-hero='1']) {
          --ag-snow-display: block;
        }
        ${SNOW_ROOT} [data-slot='conversation.input.dock']:has(> [data-slot-item] > *, > [data-slot-error]) ~ ${NATIVE_COMPOSER},
        ${SNOW_ROOT} ${NATIVE_COMPOSER} > * > [role='status'] ~ [data-composer-card] {
          --ag-snow-display: none;
        }
        ${SNOW_CARD} [data-ag-snow] {
          display: var(--ag-snow-display, block);
          position: absolute;
          left: var(--ag-snow-left, 0px);
          right: var(--ag-snow-right, 0px);
          bottom: var(--ag-snow-bottom, 5px);
          height: 0;
          z-index: -1;
          pointer-events: none;
          user-select: none;
        }
        /* Clip only the falling flakes. The rim needs to wrap down the sides of the card. */
        [data-ag-snowfall] {
          position: absolute;
          inset: auto 0 6px;
          height: 87px;
          overflow: clip;
          contain: paint;
          mask-image: linear-gradient(transparent, black 42%);
        }
        [data-ag-snowfall] > span {
          position: absolute;
          inset: -${SNOW_PITCH}px -8px 0;
          background: var(--ag-flakes);
          mask-repeat: repeat;
          animation: ag-snow-fall linear infinite;
        }
        @keyframes ag-snow-fall {
          0%    { transform: translate(-6px, 0); }
          12.5% { transform: translate(-4.25px, ${SNOW_PITCH / 8}px); }
          25%   { transform: translate(0, ${SNOW_PITCH / 4}px); }
          37.5% { transform: translate(4.25px, ${SNOW_PITCH * .375}px); }
          50%   { transform: translate(6px, ${SNOW_PITCH / 2}px); }
          62.5% { transform: translate(4.25px, ${SNOW_PITCH * .625}px); }
          75%   { transform: translate(0, ${SNOW_PITCH * .75}px); }
          87.5% { transform: translate(-4.25px, ${SNOW_PITCH * .875}px); }
          100%  { transform: translate(-6px, ${SNOW_PITCH}px); }
        }
        [data-ag-snow]::after {
          content: '';
          position: absolute;
          inset: auto 0 -8.5px;
          height: 19px;
          background: var(--ag-snowcap);
          mask: ${snowRimMask()};
        }
      }`;

    /** Measure hero outer tray offsets relative to the inner composer card in local CSS pixels. */
    function computeHeroSnowMetrics(cardRect, rowRect, cardOffsetWidth, cardOffsetHeight) {
      const values = [
        cardRect?.left, cardRect?.right, cardRect?.top, cardRect?.width, cardRect?.height,
        rowRect?.left, rowRect?.right, rowRect?.top, rowRect?.width, rowRect?.height,
        cardOffsetWidth, cardOffsetHeight,
      ];
      if (!values.every(Number.isFinite)
          || cardOffsetWidth <= 0 || cardOffsetHeight <= 0
          || cardRect.width <= 0 || cardRect.height <= 0
          || rowRect.width <= 0 || rowRect.height <= 0) return null;
      const scaleX = cardRect.width / cardOffsetWidth;
      const scaleY = cardRect.height / cardOffsetHeight;
      if (!(scaleX > 0) || !(scaleY > 0)) return null;
      const bottom = (cardRect.top - rowRect.top) / scaleY;
      if (bottom <= 0) return null;
      // Align the snow rim's x=18 corner arc center with the hero tray's 22px top corner radius (22 - 18 = 4px).
      const left = (rowRect.left - cardRect.left) / scaleX + 4;
      const right = (cardRect.right - rowRect.right) / scaleX + 4;
      return {
        bottom: Math.round(bottom * 4) / 4,
        left: Math.round(left * 4) / 4,
        right: Math.round(right * 4) / 4,
      };
    }

    /** Keep hero snow seated on the outer grey tray without CSS anchor containment breaks. */
    function installHeroSnowAlignment(node) {
      const doc = node?.ownerDocument;
      const view = doc?.defaultView;
      const card = node?.closest?.('[data-composer-card]');
      const content = node?.closest?.('[data-conversation-content]');
      if (!node || !doc || !view || !card || !content
          || content.getAttribute('data-conversation-variant') !== 'main') return () => {};

      let resizeObserver = null;
      let observedRow = null;
      let disposed = false;

      const clearHeroMetrics = () => {
        node.removeAttribute('data-ag-snow-hero');
        node.style.removeProperty('--ag-snow-bottom');
        node.style.removeProperty('--ag-snow-left');
        node.style.removeProperty('--ag-snow-right');
      };

      const disconnectResize = () => {
        resizeObserver?.disconnect();
        resizeObserver = null;
        observedRow = null;
      };

      const findHeroRow = () => {
        if (content.getAttribute('data-content-phase') !== 'hero') return null;
        if (doc.documentElement?.getAttribute('data-ag-composer') !== '1') return null;
        const hero = node.closest("[class*='_composerHero']");
        if (!hero) return null;
        for (const child of Array.from(hero.children ?? [])) {
          if (typeof child.className === 'string' && child.className.includes('_heroWorkspaceRow')) {
            return child;
          }
        }
        return null;
      };

      const sync = () => {
        if (disposed) return;
        const row = findHeroRow();
        if (!row) {
          disconnectResize();
          clearHeroMetrics();
          return;
        }
        if (observedRow !== row) {
          disconnectResize();
          observedRow = row;
          if (typeof view.ResizeObserver === 'function') {
            resizeObserver = new view.ResizeObserver(() => { sync(); });
            resizeObserver.observe(row);
            resizeObserver.observe(card);
            const hero = row.parentElement;
            if (hero) resizeObserver.observe(hero);
          }
        }
        const metrics = computeHeroSnowMetrics(
          card.getBoundingClientRect(),
          row.getBoundingClientRect(),
          card.offsetWidth,
          card.offsetHeight,
        );
        if (!metrics) {
          clearHeroMetrics();
          return;
        }
        node.style.setProperty('--ag-snow-bottom', `${metrics.bottom}px`);
        node.style.setProperty('--ag-snow-left', `${metrics.left}px`);
        node.style.setProperty('--ag-snow-right', `${metrics.right}px`);
        node.setAttribute('data-ag-snow-hero', '1');
      };

      const stack = node.closest("[class*='_composerStack'], [class*='_composerHero']");
      let mutationObserver = null;
      if (typeof view.MutationObserver === 'function') {
        mutationObserver = new view.MutationObserver(() => { sync(); });
        mutationObserver.observe(content, { attributes: true, attributeFilter: ['data-content-phase'] });
        if (stack) {
          mutationObserver.observe(stack, { childList: true, attributes: true, attributeFilter: ['class'] });
        }
        if (doc.documentElement) {
          mutationObserver.observe(doc.documentElement, { attributes: true, attributeFilter: ['data-ag-composer'] });
        }
      }
      const onResize = () => { sync(); };
      view.addEventListener?.('resize', onResize, { passive: true });
      doc.fonts?.addEventListener?.('loadingdone', onResize);
      sync();

      return () => {
        disposed = true;
        view.removeEventListener?.('resize', onResize);
        doc.fonts?.removeEventListener?.('loadingdone', onResize);
        mutationObserver?.disconnect();
        disconnectResize();
        clearHeroMetrics();
      };
    }

    /** Share the conversation motion lifecycle without observing or changing the draft. */
    function ComposerSnow({ sessionId } = {}) {
      const snowRef = useRef(null);
      useLayoutEffect(() => installHeroSnowAlignment(snowRef.current), [sessionId]);
      return h('div', { ref: snowRef, 'data-ag-snow': '', 'aria-hidden': 'true' },
        h('style', { 'data-ag-snow-style': '' }, COMPOSER_SNOW_CSS),
        h('div', { 'data-ag-snowfall': '' },
          SNOW_LAYERS.map((style, key) => h('span', { key, style }))));
    }

    /** Separate the animated viewport point from the non-animated layer origin, in local CSS units. */
    function mapCaretGeometry(rect, clip, layer, width, height) {
      const values = [rect.left, rect.top, rect.right, rect.bottom, rect.height,
        clip.left, clip.right, clip.top, clip.bottom, layer.left, layer.top, layer.width, layer.height, width, height]
      if (!values.every(Number.isFinite) || width <= 0 || height <= 0
          || layer.width <= 0 || layer.height <= 0 || rect.height <= 0 || rect.bottom <= rect.top
          || clip.right <= clip.left || clip.bottom <= clip.top) return null
      const scaleX = layer.width / width
      const scaleY = layer.height / height
      if (rect.right - rect.left > 2 * scaleX || rect.right < rect.left
          || rect.left < clip.left - 0.5 || rect.right > clip.right + 0.5
          || rect.top < clip.top - 0.5 || rect.bottom > clip.bottom + 0.5) return null
      return {
        x: rect.left / scaleX, y: rect.top / scaleY, height: rect.height / scaleY,
        originX: layer.left / scaleX, originY: layer.top / scaleY, scaleX, scaleY,
      }
    }

    /** Check that a rectangle can describe a visible caret line. */
    function isCaretRect(rect) {
      return rect !== null && rect !== undefined
        && [rect.left, rect.top, rect.right, rect.bottom, rect.height].every(Number.isFinite)
        && rect.height > 0 && rect.bottom > rect.top && rect.right >= rect.left
    }

    /** Build a collapsed measurement Range at Selection.focus without changing the selection. */
    function createFocusCaretRange(selection, editor, doc) {
      if (!selection || selection.rangeCount < 1) return null
      const node = selection.focusNode
      const offset = selection.focusOffset
      if (!node || !editor.contains(node)) return null
      const endpoint = node.nodeType === 1 ? node : node.parentElement
      const atomic = endpoint?.closest?.('[contenteditable="false"]')
      if (atomic && editor.contains(atomic)) return null
      try {
        const range = doc.createRange()
        range.setStart(node, offset)
        range.collapse(true)
        return range
      } catch {
        return null
      }
    }

    /** Read a unique visible rectangle from a DOM Range or a line-break element. */
    function readRangeRect(range) {
      try {
        const rects = range.getClientRects()
        if (rects.length === 1) return isCaretRect(rects[0]) ? rects[0] : null
        if (rects.length > 1) return null
        const rect = range.getBoundingClientRect()
        return isCaretRect(rect) ? rect : null
      } catch {
        return null
      }
    }

    const CARET_RTL_CHAR = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/u
    const CARET_STRONG_CHAR = /[\p{L}\p{N}]/u
    const CARET_NUMBER_CHAR = /\p{N}/u

    /** Resolve the adjacent Unicode code point surrounding a text offset. */
    function textCodePointBounds(text, offset, side) {
      if (!Number.isInteger(offset) || offset < 0 || offset > text.length) return null
      if (offset > 0 && offset < text.length
          && text.charCodeAt(offset - 1) >= 0xd800 && text.charCodeAt(offset - 1) <= 0xdbff
          && text.charCodeAt(offset) >= 0xdc00 && text.charCodeAt(offset) <= 0xdfff) return null
      if (side === 'previous') {
        if (offset === 0) return null
        let start = offset - 1
        const unit = text.charCodeAt(start)
        if (unit >= 0xdc00 && unit <= 0xdfff && start > 0) {
          const prior = text.charCodeAt(start - 1)
          if (prior >= 0xd800 && prior <= 0xdbff) start -= 1
        }
        return { start, end: offset }
      }
      if (offset >= text.length) return null
      let end = offset + 1
      const unit = text.charCodeAt(offset)
      if (unit >= 0xd800 && unit <= 0xdbff && end < text.length) {
        const next = text.charCodeAt(end)
        if (next >= 0xdc00 && next <= 0xdfff) end += 1
      }
      return { start: offset, end }
    }

    /** Infer a strong bidi direction for one neighboring code point. */
    function readTextDirection(textNode, offset, side) {
      const text = textNode.data ?? textNode.textContent ?? ''
      const bounds = textCodePointBounds(text, offset, side)
      if (!bounds) return null
      const character = text.slice(bounds.start, bounds.end)
      if (CARET_NUMBER_CHAR.test(character)) return null
      if (CARET_RTL_CHAR.test(character)) return 'rtl'
      return CARET_STRONG_CHAR.test(character) ? 'ltr' : null
    }

    /** Measure one neighboring Unicode code point without modifying editor DOM. */
    function readTextEdgeRect(doc, textNode, offset, side) {
      const text = textNode.data ?? textNode.textContent ?? ''
      const bounds = textCodePointBounds(text, offset, side)
      if (!bounds) return null
      try {
        const range = doc.createRange()
        range.setStart(textNode, bounds.start)
        range.setEnd(textNode, bounds.end)
        return readRangeRect(range)
      } catch {
        return null
      }
    }

    /** Find the first or last text node in one adjacent inline subtree. */
    function textLeafAtEdge(node, side) {
      if (node?.nodeType === 3) return node
      if (node?.nodeType !== 1 || node.tagName === 'BR' || node.getAttribute('contenteditable') === 'false') return null
      const children = node.childNodes
      const index = side === 'previous' ? children.length - 1 : 0
      const child = children[index]
      return child ? textLeafAtEdge(child, side) : null
    }

    /** Read a text or line-break neighbor at a Selection focus boundary. */
    function caretBoundaryCandidate(node, offset, side, doc) {
      if (node?.nodeType === 3) return {
        rect: readTextEdgeRect(doc, node, offset, side),
        direction: readTextDirection(node, offset, side),
      }
      if (node?.nodeType !== 1) return {}
      if (node.tagName === 'BR') return side === 'next' ? { breakNode: node } : {}
      const child = node.childNodes[side === 'previous' ? offset - 1 : offset]
      if (!child) return {}
      if (child.nodeType === 1 && child.tagName === 'BR') {
        return { breakNode: child }
      }
      if (child.nodeType === 1 && child.getAttribute('contenteditable') === 'false') return { atomic: true }
      if (child.nodeType === 1 && child.tagName === 'P' && child.textContent === '') return { paragraph: child }
      const leaf = textLeafAtEdge(child, side)
      if (!leaf) return {}
      const edge = side === 'previous' ? (leaf.data ?? '').length : 0
      return {
        rect: readTextEdgeRect(doc, leaf, edge, side),
        direction: readTextDirection(leaf, edge, side),
      }
    }

    /** Convert a neighboring glyph box to its logical caret edge. */
    function caretEdgeRect(rect, side, direction) {
      if (!rect || (direction !== 'ltr' && direction !== 'rtl')) return null
      const x = side === 'previous'
        ? (direction === 'rtl' ? rect.left : rect.right)
        : (direction === 'rtl' ? rect.right : rect.left)
      return { left: x, right: x, top: rect.top, bottom: rect.bottom, height: rect.height }
    }

    /** Find the Lexical paragraph containing a focus endpoint. */
    function caretParagraph(node, editor) {
      for (let element = node?.nodeType === 1 ? node : node?.parentElement;
        element && element !== editor; element = element.parentElement) {
        if (element.tagName === 'P') return element
      }
      return null
    }

    /** Recognize a blank Lexical draft without treating spaces, chips or extra lines as empty. */
    function isEmptyComposer(editor) {
      const root = editor.childNodes
      if (root.length > 1) return false
      const children = root[0]?.tagName === 'P' ? root[0].childNodes : root
      const child = children[0]
      return children.length === 0 || (children.length === 1
        && (child.tagName === 'BR' || (child.nodeType === 3 && child.data === '')))
    }

    /** Strip leading from a line box when the browser has no measured text caret. */
    function caretFromLineBox(rect, style, scaleY) {
      const fontSize = Number.parseFloat(style.fontSize)
      if (!(fontSize > 0)) return null
      const height = Math.round(fontSize * 1.2) * scaleY
      if (height >= rect.height) return rect
      const top = rect.top + Math.floor((rect.height - height) / (2 * scaleY)) * scaleY
      return { left: rect.left, right: rect.right, top, bottom: top + height, height }
    }

    /** A trailing Lexical placeholder occupies the last line, but does not create another one. */
    function isManagedBreak(node) {
      return node?.tagName === 'BR' && node.getAttribute?.('data-lexical-managed-linebreak') === 'true'
    }

    /** Select the BR itself if it has no usable element box. Never alter the editor selection. */
    function readBreakRect(marker) {
      const rect = readRangeRect(marker)
      if (rect) return rect
      const range = marker.ownerDocument?.createRange()
      if (!range || !marker.parentNode) return null
      range.selectNode(marker)
      return readRangeRect(range)
    }

    /** Measure the break on the current line, never the one ending the previous line. */
    function paragraphCaretRect(paragraph, marker, view, scaleY) {
      if (paragraph?.tagName !== 'P' || (!marker && paragraph.textContent)) return null
      const style = view.getComputedStyle(paragraph)
      if (marker) {
        const rect = readBreakRect(marker)
        if (rect) return caretFromLineBox(rect, style, scaleY)
      }

      // Without a BR box only the paragraph edges are known. Never count breaks through soft wraps.
      const leading = marker && marker === paragraph.childNodes[0]
      const trailing = isManagedBreak(marker) && marker === paragraph.lastChild
      if (!leading && !trailing && !isEmptyComposer(paragraph)) return null
      if (paragraph.firstChild?.getAttribute?.('contenteditable') === 'false') return null
      const box = paragraph.getBoundingClientRect()
      const pitch = Number.parseFloat(style.lineHeight) * scaleY
      if (!isCaretRect(box) || !(pitch > 0) || pitch > box.height + 0.5) return null
      const x = style.direction === 'rtl' ? box.right : box.left
      const top = leading ? box.top : box.bottom - pitch
      return caretFromLineBox({ left: x, right: x, top, bottom: top + pitch, height: pitch }, style, scaleY)
    }

    /** Measure the active Selection focus, including safe empty-line and BR fallbacks. */
    function readCaretRangeRect(range, selection, editor, view, endKeyed, scaleY = 1) {
      const node = selection.focusNode
      const offset = selection.focusOffset
      const direct = readRangeRect(range)
      if (direct) {
        if (node.nodeType !== 1) return direct
        const onBreak = node.childNodes[offset]?.tagName === 'BR' || node.childNodes[offset - 1]?.tagName === 'BR'
        if (!onBreak && !isEmptyComposer(node)) return direct
        return caretFromLineBox(direct, view.getComputedStyle(node), scaleY)
      }
      const previous = caretBoundaryCandidate(node, offset, 'previous', editor.ownerDocument)
      const next = caretBoundaryCandidate(node, offset, 'next', editor.ownerDocument)
      const before = caretEdgeRect(previous.rect, 'previous', previous.direction)
      const after = caretEdgeRect(next.rect, 'next', next.direction)
      if (before && after) {
        if (previous.direction !== next.direction) return null
        if (Math.abs(before.top - after.top) <= 0.5) {
          const tolerance = Math.max(2, Math.min(6, before.height * 0.2))
          if (Math.abs(before.left - after.left) > tolerance) return null
          const x = (before.left + after.left) / 2
          return { ...before, left: x, right: x }
        }
        return endKeyed ? before : after
      }
      if (before) return before
      if (after) return after
      if (previous.atomic || next.atomic) return null
      // A mouse placement can resolve to either side of the last managed BR.
      const marker = next.breakNode ?? (isManagedBreak(previous.breakNode) ? previous.breakNode : null)
      const paragraph = marker?.parentElement ?? previous.paragraph ?? next.paragraph ?? caretParagraph(node, editor)
      return paragraphCaretRect(paragraph, marker, view, scaleY)
    }

    /** Move the origin instantly, and let CSS retarget only the viewport-space glide. */
    function positionCaret(style, geometry, previous, duration) {
      // Only transform transitions. A separate translate cancels a moving card even mid-glide.
      style.translate = `${-geometry.originX}px ${-geometry.originY}px`
      style.height = `${geometry.height}px`
      const canSlide = duration > 0 && previous
        && previous.scaleX === geometry.scaleX && previous.scaleY === geometry.scaleY
      // Compare with the last submitted target, not each noisy sample in succession.
      if (canSlide && Math.abs(previous.x - geometry.x) < 0.25 && Math.abs(previous.y - geometry.y) < 0.25) {
        return previous
      }
      style.transitionDuration = `${canSlide ? duration : 0}ms`
      style.transform = `translate3d(${geometry.x}px, ${geometry.y}px, 0)`
      return geometry
    }

    const CARET_MOTION_MS = 140

    /** Coalesce input, selection and layout events into a cancellable frame with one optional settling read. */
    function createCaretFrameQueue(view, paint) {
      let frame = null
      let direct = false
      let restart = false
      let scrolled = false
      let moving = false
      let settlingMove = false

      /** Release the queued frame and all hints from the previous focus lifetime. */
      function cancel() {
        if (frame !== null) view.cancelAnimationFrame(frame)
        frame = null
        direct = restart = scrolled = moving = settlingMove = false
      }

      /** An explicit focus or viewport reset wins over input in the same frame. */
      function schedule(immediate = false, blink = false) {
        direct ||= immediate
        restart ||= blink
        if (frame === null) frame = view.requestAnimationFrame(flush)
      }

      /** Follow manual scrolls immediately, including when a keyup only resets blinking. */
      function scheduleScroll() {
        scrolled = true
        schedule()
      }

      /** Preserve a glide when an edit or pointer placement scrolls the input into view. */
      function scheduleMove(blink = true) {
        moving = true
        schedule(false, blink)
      }

      /** The scroll event can land one frame after the edit that triggered it. */
      function flush() {
        const snap = direct || (scrolled && !moving && !settlingMove)
        const resetBlink = restart
        const again = scrolled || moving
        settlingMove = moving
        frame = null
        direct = restart = scrolled = moving = false
        if (again) schedule()
        paint(snap ? 0 : CARET_MOTION_MS, resetBlink)
      }
      return { schedule, scheduleMove, scheduleScroll, cancel }
    }

    /** Styles owned by the additive overlay component; the editor receives no marker. */
    const COMPOSER_CARET_CSS = `
    :root[data-ag-theme='1'][data-ag-motion-enabled='1'] [data-composer-card] [data-ag-caret-layer] {
      position: absolute;
      inset: 0 auto auto 0;
      box-sizing: border-box;
      overflow: hidden;
      z-index: 2;
      pointer-events: none;
      opacity: 0;
    }
    :root[data-ag-theme='1'][data-ag-motion-enabled='1'] [data-composer-card] [data-ag-caret-layer][data-active] {
      opacity: 1;
    }
    :root[data-ag-theme='1'][data-ag-motion-enabled='1'] [data-composer-card] [data-ag-caret-layer] > [data-ag-caret] {
      position: absolute;
      inset: 0 auto auto 0;
      width: 1px;
      border-radius: 1px;
      opacity: 1;
      pointer-events: none;
      transition-property: transform;
      transition-duration: ${CARET_MOTION_MS}ms;
      transition-timing-function: cubic-bezier(.33, 1, .68, 1);
    }
    @media (prefers-reduced-motion: no-preference) {
    :root[data-ag-theme='1'][data-ag-motion-enabled='1'] [data-composer-card]:has([data-ag-caret-layer][data-active])
      [data-composer-input][contenteditable='true']:focus:not([data-composer-chip-selected]) {
      caret-color: transparent;
    }
    }
    @media (prefers-reduced-motion: reduce) {
      [data-composer-card] [data-ag-caret-layer] { display: none; }
      [data-composer-card] [data-ag-caret-layer] > [data-ag-caret] {
        transition: none !important;
      }
    }
    `

    /** Install a range-driven caret overlay for the one editable input in a card. */
    function installComposerCaret(layer, card) {
      const editors = card?.querySelectorAll('[data-composer-input]')
      const editor = editors?.length === 1 ? editors[0] : null
      const scroll = editor?.closest('[data-input-scroll]')
      const doc = card?.ownerDocument
      const view = doc?.defaultView
      if (!layer || !card || !editor || !scroll || !card.contains(layer) || !view
          || !view.matchMedia || !view.AbortController || !view.requestAnimationFrame
          || !view.MutationObserver || typeof layer.animate !== 'function') return () => {}

      const preference = view.matchMedia('(prefers-reduced-motion: reduce)')
      const caret = doc.createElement('span')
      if (!('translate' in caret.style)) return () => {}
      caret.setAttribute('data-ag-caret', '')
      caret.setAttribute('aria-hidden', 'true')
      caret.style.opacity = '1'
      const oldWidth = layer.style.width
      const oldHeight = layer.style.height
      const oldActive = layer.getAttribute('data-active')
      const hadActive = layer.hasAttribute('data-active')

      /** Size the overlay only while the focused editor can keep its clip box up to date. */
      function resizeCaretLayer(width, height) {
        layer.style.width = `${width}px`
        layer.style.height = `${height}px`
      }

      layer.appendChild(caret)

      const frames = createCaretFrameQueue(view, paint)
      const base = new view.AbortController()
      let active = null
      let mutationObserver = null
      let resizeObserver = null
      let blink = null
      let disposed = false
      let pointerDown = false
      let endKeyed = false
      let previous = null
      let cachedCaretColor = null

      /** Cancel the cached blink animation and leave the owned span visible. */
      function stopBlink() {
        if (blink !== null) blink.cancel()
        caret.style.opacity = '1'
      }

      /** Return the host caret color only while the native caret is not hidden. */
      function readCaretColor() {
        if (layer.hasAttribute('data-active')) return cachedCaretColor
        const style = view.getComputedStyle(editor)
        const native = style.caretColor
        const color = native === 'auto' ? style.color : native
        if (!color || color === 'transparent' || /rgba\([^)]*,\s*0(?:\.0+)?\s*\)$/i.test(color)) return null
        cachedCaretColor = color
        return color
      }

      /** Reveal the native caret. Only an empty, focused draft keeps a starting position. */
      function clearVisual(anchor = null) {
        if (layer.hasAttribute('data-active')) layer.removeAttribute('data-active')
        cachedCaretColor = null
        previous = anchor
        stopBlink()
      }

      /** Reject rotated, skewed, perspective, mirrored, or disconnected geometry. */
      function isAxisAligned() {
        let reachedCard = false
        for (let node = layer; node; node = node.parentElement) {
          const style = view.getComputedStyle(node)
          if ((style.rotate && style.rotate !== 'none') || (style.perspective && style.perspective !== 'none')) return false
          if (style.transform !== 'none') {
            const Matrix = view.DOMMatrixReadOnly
            if (!Matrix) return false
            let matrix
            try { matrix = new Matrix(style.transform) } catch { return false }
            if (!matrix.is2D || Math.abs(matrix.b) > 0.001 || Math.abs(matrix.c) > 0.001
                || matrix.a <= 0 || matrix.d <= 0) return false
          }
          if (node === card) reachedCard = true
          if (node === doc.documentElement) break
        }
        return reachedCard
      }

      /** Measure one visible Selection focus and map it into the owned layer. */
      function measure() {
        if (disposed || preference.matches || doc.hidden || !doc.hasFocus()
            || doc.activeElement !== editor || !editor.isConnected || !card.contains(layer)
            || doc.documentElement.getAttribute('data-ag-motion-enabled') !== '1'
            || editor.getAttribute('contenteditable') !== 'true'
            || editor.hasAttribute('data-composer-chip-selected')) return null
        const editorStyle = view.getComputedStyle(editor)
        if (editorStyle.display === 'none' || editorStyle.visibility === 'hidden'
            || editorStyle.visibility === 'collapse' || editor.getClientRects().length === 0) return null

        const cardWidth = card.offsetWidth
        const cardHeight = card.offsetHeight
        if (cardWidth <= 0 || cardHeight <= 0 || card.getClientRects().length === 0) return null
        if (layer.offsetWidth !== cardWidth || layer.offsetHeight !== cardHeight) {
          // The overlay clips to the new card; its origin is compensated separately in paint().
          resizeCaretLayer(cardWidth, cardHeight)
        }
        if (!isAxisAligned()) return null
        const editorTransform = editorStyle.transform
        if (editorTransform !== 'none' || editorStyle.writingMode !== 'horizontal-tb') return null
        const layerRect = layer.getBoundingClientRect()
        const cardRect = card.getBoundingClientRect()
        const scaleX = layerRect.width / layer.offsetWidth
        const scaleY = layerRect.height / layer.offsetHeight
        if (!(scaleX > 0) || !(scaleY > 0) || !Number.isFinite(scaleX) || !Number.isFinite(scaleY)
            || Math.abs(layerRect.left - cardRect.left) > 1
            || Math.abs(layerRect.top - cardRect.top) > 1
            || Math.abs(layerRect.width - cardRect.width) > 1.5
            || Math.abs(layerRect.height - cardRect.height) > 1.5) return null

        const selection = doc.getSelection()
        if (pointerDown && !selection?.isCollapsed) return null
        const range = createFocusCaretRange(selection, editor, doc)
        if (!selection || !range) return null
        const rect = readCaretRangeRect(range, selection, editor, view, endKeyed, scaleY)
        if (!rect) return null
        const scrollRect = scroll.getBoundingClientRect()
        const geometry = mapCaretGeometry(rect, scrollRect, layerRect, layer.offsetWidth, layer.offsetHeight)
        const color = readCaretColor()
        return geometry && color ? { ...geometry, color } : null
      }

      /** Start or restart the one cached 450 ms delayed, one-second blink. */
      function startBlink() {
        const keyframes = [
          { opacity: 1, offset: 0 },
          { opacity: 0, offset: 0.5 },
          { opacity: 1, offset: 1 },
        ]
        if (blink === null) {
          blink = caret.animate(keyframes, {
            duration: 1000, delay: 450, iterations: Infinity, easing: 'steps(2, end)',
          })
        } else {
          blink.cancel()
          blink.play()
        }
      }

      /** Retarget the existing CSS transition from its current interpolated position. */
      function paint(duration, restart) {
        const geometry = measure()
        if (!geometry) {
          clearVisual()
          return
        }
        const native = isEmptyComposer(editor)
        previous = positionCaret(caret.style, geometry, previous, native ? 0 : duration)
        if (native) {
          // Keep the invisible overlay parked at the line start for the first keystroke.
          clearVisual(geometry)
          return
        }
        caret.style.backgroundColor = geometry.color
        layer.setAttribute('data-active', '')
        if (blink === null || restart || blink.playState === 'idle' || blink.playState === 'finished') startBlink()
      }

      /** Keep the browser's editor and selection authoritative while moving only our own caret. */
      function attachFocused() {
        if (active !== null) return
        active = new view.AbortController()
        const options = { signal: active.signal }
        const direct = () => frames.schedule(true)
        const slide = () => frames.schedule(false, true)
        const input = () => {
          endKeyed = false
          frames.scheduleMove()
        }
        for (const type of ['input', 'paste', 'compositionstart', 'compositionupdate', 'compositionend']) {
          editor.addEventListener(type, input, options)
        }
        editor.addEventListener('keydown', event => {
          if (event.isComposing || event.key === 'Process') return
          endKeyed = event.key === 'End' && !event.ctrlKey && !event.metaKey && !event.altKey
        }, options)
        editor.addEventListener('keyup', slide, options)
        editor.addEventListener('pointerdown', () => {
          pointerDown = true
          endKeyed = false
        }, options)
        const releasePointer = () => {
          if (!pointerDown) return
          pointerDown = false
          frames.scheduleMove()
        }
        for (const type of ['pointerup', 'pointercancel']) {
          doc.addEventListener(type, releasePointer, { ...options, capture: true })
        }
        doc.addEventListener('selectionchange', slide, options)
        scroll.addEventListener('scroll', frames.scheduleScroll, { ...options, passive: true })
        view.addEventListener('resize', direct, { ...options, passive: true })
        view.visualViewport?.addEventListener('resize', direct, { ...options, passive: true })

        mutationObserver = new view.MutationObserver(records => {
          if (editor.getAttribute('contenteditable') !== 'true' || editor.hasAttribute('data-composer-chip-selected')
              || (layer.hasAttribute('data-active') && isEmptyComposer(editor))) clearVisual()
          // Lexical handles Shift+Enter itself, so the edit may have no native input event.
          if (records.some(record => record.type !== 'attributes')) frames.scheduleMove(false)
          else frames.schedule()
        })
        mutationObserver.observe(editor, {
          subtree: true, childList: true, characterData: true, attributes: true,
          attributeFilter: ['contenteditable', 'data-composer-composing', 'data-composer-chip-selected'],
        })
        if (view.ResizeObserver) {
          resizeObserver = new view.ResizeObserver(() => frames.schedule())
          resizeObserver.observe(card)
          resizeObserver.observe(scroll)
        }
        direct()
      }

      /** Stop focused-state resources and reveal the native caret immediately. */
      function detachFocused() {
        if (active !== null) active.abort()
        active = null
        mutationObserver?.disconnect()
        mutationObserver = null
        resizeObserver?.disconnect()
        resizeObserver = null
        frames.cancel()
        pointerDown = false
        endKeyed = false
        clearVisual()
        // The transparent box would otherwise keep the old scroll extent after attachment removal.
        resizeCaretLayer(0, 0)
      }

      /** Match active listeners to focus, visibility, motion preference, and root setting. */
      function sync() {
        if (disposed) return
        const focused = doc.activeElement === editor && editor.isConnected && card.contains(layer)
          && doc.hasFocus() && !doc.hidden && !preference.matches
          && doc.documentElement.getAttribute('data-ag-motion-enabled') === '1'
        if (focused) attachFocused()
        else detachFocused()
      }

      editor.addEventListener('focus', sync, { signal: base.signal })
      editor.addEventListener('blur', detachFocused, { signal: base.signal })
      doc.addEventListener('visibilitychange', sync, { signal: base.signal })
      view.addEventListener('focus', sync, { signal: base.signal })
      view.addEventListener('blur', detachFocused, { signal: base.signal })
      preference.addEventListener('change', sync, { signal: base.signal })
      sync()

      /** Release every local resource and restore the React-owned layer attributes. */
      return function cleanupComposerCaret() {
        if (disposed) return
        disposed = true
        base.abort()
        detachFocused()
        if (caret.parentNode === layer) layer.removeChild(caret)
        layer.style.width = oldWidth
        layer.style.height = oldHeight
        if (hadActive) layer.setAttribute('data-active', oldActive ?? '')
        else layer.removeAttribute('data-active')
      }
    }

    /** Keep composer geometry and focused listeners isolated to one Session occurrence. */
    function ComposerCaretOverlay(props) {
      const theme = props.useTheme(snapshot => snapshot.active)
      return h(ComposerCaretSession, { ...props, theme, key: props.sessionId })
    }

    /** Own the caret layer without changing the editor's content or attributes. */
    function ComposerCaretSession({ sessionId, theme }) {
      const layerRef = useRef(null)
      useLayoutEffect(() => {
        const layer = layerRef.current
        const content = layer?.closest('[data-conversation-content]')
        const nativeBar = layer?.closest('[data-slot="conversation.composer.bar"]')
        const card = layer?.closest('[data-composer-card]')
        if (content?.getAttribute('data-conversation-variant') !== 'main'
            || content.getAttribute('data-conversation-session') !== sessionId
            || nativeBar?.getAttribute('data-plugin') !== '@deepseek-ai/dsh-client-ui-conversation'
            || !card) return undefined
        return installComposerCaret(layer, card)
      }, [sessionId, theme])
      return h(React.Fragment, null,
        h('style', { 'data-ag-caret-style': '' }, COMPOSER_CARET_CSS),
        h('div', { ref: layerRef, 'data-ag-caret-layer': '', 'aria-hidden': 'true' }))
    }

    /** Track new local transcript requests and promote local queue ids only when Chat owns a bubble. */
    function createMessageMotionTracker(pending, order, waiting = new Map(), initialInbox) {
      // A claim removes the queue row before Chat publishes the message. Keep confirmed identities across that gap.
      if (waiting.size && initialInbox?.['next-turn']) {
        const queued = new Set(initialInbox['next-turn'].map(item => item.source?.rpcId));
        for (const [id, messageId] of waiting) {
          if (messageId === undefined && !queued.has(id)) waiting.delete(id);
        }
      }
      const seen = new Set(waiting.keys());
      const recentRows = new Map();
      const arrivals = new Map();
      let previousOrder = order;
      // Already visible steering rows and transcript echoes form the baseline; queued receipts are still pending.
      for (const item of initialInbox?.['next-step'] ?? []) {
        if (item.source?.kind !== 'user' || !item.source.rpcId) continue;
        seen.add(item.source.rpcId);
        waiting.delete(item.source.rpcId);
      }
      remember(pending, true);
      let checkInitialRows = waiting.size > 0;

      /** Remember even a receipt that React batches away before the next layout effect. */
      function remember(items, baseline = false) {
        for (const { requestId, placement, text } of items) {
          if (seen.has(requestId)) continue;
          seen.add(requestId);
          if (!text?.trim()) continue;
          if (placement === 'queued') waiting.set(requestId, undefined);
          if (!baseline && placement === 'transcript') arrivals.set(requestId, { requestId, echoGroup: 'transcript' });
        }
      }

      /** A completed echo must never start over when its durable counterpart mounts. */
      function finish(entry) {
        if (arrivals.get(entry.requestId) !== entry) return;
        arrivals.delete(entry.requestId);
        if (entry.animation) {
          entry.animation.onfinish = null;
          entry.animation.cancel();
        }
      }

      /** Forget the current view without changing the host's rows or scroll position. */
      function clear() {
        for (const entry of arrivals.values()) finish(entry);
        recentRows.clear();
      }

      /** Bound retired identities by count, never by the time the host takes to confirm. */
      function prune(items, inbox) {
        if (seen.size <= MESSAGE_ID_CACHE_SIZE && recentRows.size <= MESSAGE_ID_CACHE_SIZE) return;
        const live = new Set(items.map(item => item.requestId));
        for (const list of ['next-turn', 'next-step']) {
          for (const item of inbox?.[list] ?? []) live.add(item.source?.rpcId);
        }
        // A claim and a deletion both leave the inbox. Bound missing claims separately from unrelated receipts.
        const claims = [];
        for (const [id, messageId] of waiting) {
          if (messageId !== undefined && !live.has(id)) claims.push(id);
        }
        for (const id of claims.slice(-MESSAGE_ID_CACHE_SIZE)) live.add(id);
        for (const cache of [seen, recentRows]) {
          for (const id of cache.keys()) {
            if (cache.size <= MESSAGE_ID_CACHE_SIZE) break;
            const entry = arrivals.get(id);
            if (live.has(id) || entry?.animation || entry?.key !== undefined) continue;
            cache.delete(id);
            if (cache === seen) {
              arrivals.delete(id);
              waiting.delete(id);
            }
          }
        }
      }

      /** Only exact queue identities can distinguish a claimed message from unrelated history. */
      function rowRequestId(node, requireClaim) {
        if (node?.kind !== 'user' && node?.kind !== 'steering') return;
        const { source, messageId } = node.data ?? {};
        if (source?.kind !== 'user' || !source.rpcId) return;
        if (requireClaim && (!messageId || waiting.get(source.rpcId) !== messageId)) return;
        return source.rpcId;
      }

      /** DSH can insert an opening prompt before an existing process control. Compare keys, not positions. */
      function readRows(nextOrder, nodes, items) {
        // A queued message delivered while away may already be in the first snapshot on return.
        if (checkInitialRows) {
          checkInitialRows = false;
          for (const key of previousOrder) {
            if (!waiting.size) break;
            const id = rowRequestId(nodes.get(key), true);
            if (id) waiting.delete(id);
          }
        }
        if (nextOrder === previousOrder) return;
        const before = previousOrder;
        previousOrder = nextOrder;
        let start = 0;
        while (start < before.length && before[start] === nextOrder[start]) start++;
        const removed = new Set(before.slice(start));
        const added = nextOrder.slice(start).filter(key => !removed.delete(key));
        const replaced = before.length > 0 && removed.size === before.length;
        if (replaced) {
          clear();
          for (const item of items) seen.add(item.requestId);
        } else if (removed.size) {
          for (const entry of arrivals.values()) if (removed.has(entry.key)) finish(entry);
          for (const [id, key] of recentRows) if (removed.has(key)) recentRows.delete(id);
        }
        for (const key of added) {
          const id = rowRequestId(nodes.get(key), replaced);
          if (id && !recentRows.has(id)) recentRows.set(id, key);
        }
      }

      /** Mirror Chat's two unkeyed row groups. Foreign and attachment-only rows still occupy a position. */
      function echoPositions(items, inbox) {
        const transcript = new Map();
        const steering = new Map();
        const local = new Set();
        for (const { requestId, placement } of items) {
          if (placement === 'queued') continue;
          local.add(requestId);
          if (placement === 'transcript' && !recentRows.has(requestId)) transcript.set(requestId, transcript.size);
        }
        for (const item of inbox?.['next-step'] ?? []) {
          const source = item.source;
          // Chat replaces non-queued local submissions with their own echo or suppresses them after admission.
          if (source?.kind !== 'user' || local.has(source.rpcId)) continue;
          steering.set(source.rpcId ?? item, steering.size);
        }
        return { transcript, steering };
      }

      /** Removing or editing a queue item never starts an animation. Require a matching Chat identity. */
      function update(items, nextOrder, nodes, inbox) {
        remember(items);
        for (const row of inbox?.['next-turn'] ?? []) {
          const id = row.source?.rpcId;
          if (row.source?.kind === 'user' && waiting.has(id)) waiting.set(id, row.id);
        }
        readRows(nextOrder, nodes, items);
        const positions = echoPositions(items, inbox);
        for (const requestId of waiting.keys()) {
          const key = recentRows.get(requestId);
          const steered = positions.steering.has(requestId);
          if (key === undefined && !steered) continue;
          waiting.delete(requestId);
          const automatic = !steered && nodes.get(key)?.kind === 'user';
          arrivals.set(requestId, { requestId, echoGroup: 'steering', automatic });
        }
        const targets = [];
        for (const entry of arrivals.values()) {
          const echoes = positions[entry.echoGroup];
          entry.key ??= recentRows.get(entry.requestId);
          entry.echoIndex = echoes.get(entry.requestId);
          entry.echoCount = echoes.size;
          if (entry.key !== undefined || entry.echoIndex !== undefined) targets.push(entry);
        }
        prune(items, inbox);
        return targets;
      }

      /** Leave an in-flight animation alone when the reader takes over scrolling. */
      function discardWaiting() {
        for (const entry of arrivals.values()) if (!entry.animation) finish(entry);
      }
      return { remember, update, finish, clear, discardWaiting };
    }

    /** Exclude the part of the conversation covered by the sticky composer. */
    function isMessageVisible(rect, viewport, composerTop, automatic = false) {
      const bottom = Math.min(viewport.bottom, composerTop);
      const visible = Math.min(rect.bottom, bottom) - Math.max(rect.top, viewport.top);
      if (rect.width <= 0 || rect.height <= 0 || visible <= 0) return false;
      // Allow space for both the initial translation and a line of text, even for tall prompts.
      return !automatic || visible + 0.5 >= Math.min(rect.height, bottom - viewport.top, 2 * MESSAGE_RISE_PX);
    }

    /** Auto-dequeue coincides with the previous turn folding and the native tail landing. */
    function readyForArrival(entry, rect, viewport, composerTop, folding, atFrame) {
      const visible = isMessageVisible(rect, viewport, composerTop, entry.automatic);
      if (!entry.automatic || entry.animation) return visible;
      if (!visible || folding) {
        entry.sample = null;
        return false;
      }
      const previous = entry.sample;
      const bottom = Math.min(viewport.bottom, composerTop);
      if (!previous || atFrame) entry.sample = { top: rect.top, bottom };
      return atFrame && !!previous && Math.abs(previous.top - rect.top) <= 0.5
        && Math.abs(previous.bottom - bottom) <= 0.5;
    }

    /** Keep one animation clock while DSH replaces an echo with its permanent bubble. */
    function presentMessageArrival(entry, bubble, visible, finish) {
      if (!bubble) return false;
      if (entry.animation) {
        if (entry.animation.effect.target !== bubble) entry.animation.effect.target = bubble;
        return true;
      }
      if (!visible) return false;
      if (typeof bubble.animate !== 'function') {
        finish();
        return true;
      }
      entry.animation = bubble.animate([
        { transform: `translateY(${MESSAGE_RISE_PX}px) scale(0.985)`, opacity: 0.15 },
        { transform: 'translateY(0) scale(1)', opacity: 1 },
      ], { duration: MESSAGE_ARRIVAL_DURATION_MS, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      entry.animation.onfinish = finish;
      return true;
    }

    /** Resolve exact row identities inside this Chat occurrence, never by comparing prompt text. */
    function resolveMessageBubble(flow, groups, entry) {
      if (!flow) return null;
      const echoes = groups[entry.echoGroup];
      const row = entry.key !== undefined
        ? flow.querySelector(`[data-chat-node-key="${CSS.escape(entry.key)}"]`)
        : echoes.length === entry.echoCount ? echoes[entry.echoIndex] : null;
      if (!row || row.closest('[hidden], [data-turn-process-hidden]')
        || row.closest('[data-chat-flow]') !== flow.closest('[data-chat-flow]')) return null;
      return row.querySelector('[data-message-bubble]');
    }

    /** Recheck unpainted rows on host layout or scroll, stopping as soon as they arrive. */
    function installMessageArrival(marker, sessionId, source, initial) {
      const content = marker.closest('[data-conversation-content]');
      const scroller = marker.closest('[data-conversation-scroll]');
      const composer = marker.closest('[data-composer-seat]');
      if (content?.getAttribute('data-conversation-variant') !== 'main'
        || content.getAttribute('data-conversation-session') !== sessionId || !scroller) return null;
      const view = marker.ownerDocument.defaultView;
      const tracker = createMessageMotionTracker(initial.pending, initial.order, initial.queuedRequests, initial.inbox);
      let snapshot;
      let frame = null;
      let watching = null;
      let disposed = false;

      /** Coalesce the native scroll, resize and message mount signals. */
      function queue() {
        if (!disposed && frame === null) frame = view.requestAnimationFrame(() => {
          frame = null;
          paint(true);
        });
      }

      /** Release all pending checks, including a scheduled frame on session change. */
      function stopWatching() {
        if (frame !== null) view.cancelAnimationFrame(frame);
        frame = null;
        watching?.abort();
        watching = null;
      }

      /** A reader taking control must not encounter a deferred entrance in history. */
      function abandon(event) {
        if (composer?.contains(event.target)) return;
        stopWatching();
        tracker.discardWaiting();
      }

      /** Only observe this scroller, and only for an identified request awaiting its first visible row. */
      function watch() {
        if (watching) return;
        watching = new view.AbortController();
        const { signal } = watching;
        const options = { passive: true, signal };
        scroller.addEventListener('scroll', queue, options);
        for (const type of ['wheel', 'touchmove', 'pointerdown']) scroller.addEventListener(type, abandon, options);
        scroller.addEventListener('keydown', event => {
          if (['PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(event.key)) abandon(event);
        }, { signal });
        const mounts = new view.MutationObserver(queue);
        mounts.observe(scroller, {
          childList: true, subtree: true, attributes: true,
          attributeFilter: ['data-input-fold', 'hidden', 'data-turn-process-hidden'],
        });
        const resize = view.ResizeObserver && new view.ResizeObserver(queue);
        resize?.observe(scroller);
        if (composer) resize?.observe(composer);
        signal.addEventListener('abort', () => {
          mounts.disconnect();
          resize?.disconnect();
        }, { once: true });
        queue();
      }

      /** Consume the opportunity only after a visible bubble has actually started moving. */
      function paint(atFrame = false) {
        if (disposed || !snapshot) return;
        const targets = tracker.update(snapshot.pending, snapshot.order, snapshot.nodes, snapshot.inbox);
        if (targets.length === 0) return stopWatching();
        let waiting = false;
        const flow = Array.from(scroller.querySelectorAll('[data-slot="conversation.chat.flow"]'))
          .find(slot => slot.closest('[data-conversation-content]') === content);
        const echoes = {
          transcript: flow?.querySelectorAll(':scope > [data-submission-echo]:not([data-pending-steering])'),
          steering: flow?.querySelectorAll(':scope > [data-pending-steering]:not([data-submission-echo])'),
        };
        const viewport = scroller.getBoundingClientRect();
        const seat = composer?.getBoundingClientRect();
        const composerTop = seat?.height > 0 ? seat.top : viewport.bottom;
        const folding = flow?.closest('[data-chat-flow]')?.hasAttribute('data-input-fold');
        for (const entry of targets) {
          const bubble = resolveMessageBubble(flow, echoes, entry);
          const ready = bubble && readyForArrival(entry, bubble.getBoundingClientRect(), viewport, composerTop, folding, atFrame);
          if (presentMessageArrival(entry, bubble, ready, () => tracker.finish(entry))) continue;
          waiting = true;
          // A missing, occluded or folding row waits on host events, not a continuous frame loop.
          if (bubble && entry.sample) queue();
        }
        if (waiting) watch();
        else stopWatching();
      }

      let lastPending = initial.pending;
      const unsubscribe = source?.subscribe(() => {
        const items = source.getSnapshot().pendingSubmissions;
        if (lastPending === items) return;
        lastPending = items;
        tracker.remember(items);
        queue();
      });
      return {
        update(next) {
          snapshot = next;
          paint();
        },
        dispose() {
          disposed = true;
          unsubscribe?.();
          stopWatching();
          tracker.clear();
        },
      };
    }

    /** Keep the animation lifetime scoped to the main session's resident composer. */
    function MessageArrival(props) {
      if (typeof props.useChat !== 'function' || typeof props.useSession !== 'function') return null;
      return h(MessageArrivalSession, { ...props, key: props.sessionId });
    }

    /** Observe submission and Chat changes before paint without replacing any native renderer. */
    function MessageArrivalSession({ sessionId, useSession, useChat, useProjection, arrivalSource, queuedRequests }) {
      const inbox = useProjection('inbox');
      const pending = useSession(snapshot => snapshot.pendingSubmissions);
      const order = useChat(snapshot => snapshot.order);
      const nodes = useChat(snapshot => snapshot.nodes);
      const marker = useRef(null);
      const controller = useRef(null);
      useLayoutEffect(() => {
        controller.current = installMessageArrival(marker.current, sessionId, arrivalSource, { pending, order, inbox, queuedRequests });
        return () => controller.current?.dispose();
      }, [sessionId, arrivalSource, queuedRequests]);
      useLayoutEffect(() => {
        controller.current?.update({ pending, order, nodes, inbox });
      }, [sessionId, arrivalSource, queuedRequests, pending, order, nodes, inbox]);
      return h('span', { ref: marker, hidden: true, 'aria-hidden': 'true' });
    }

    function createSettingsRow(controller) {
      return function AntigravityThemeSettingsRow({ t }) {
        const [prefs, setPrefs] = useState(() => controller.get());
        useEffect(() => controller.subscribe(setPrefs), []);

        const items = [
          { key: 'cleanBrand', title: t('cleanBrandTitle'), desc: t('cleanBrandDesc') },
          { key: 'framedCanvas', title: t('framedCanvasTitle'), desc: t('framedCanvasDesc') },
          { key: 'topTitlebarHeader', title: t('topTitlebarHeaderTitle'), desc: t('topTitlebarHeaderDesc') },
          { key: 'hideWindowsMenu', title: t('hideWindowsMenuTitle'), desc: t('hideWindowsMenuDesc') },
          { key: 'compactSidebar', title: t('compactSidebarTitle'), desc: t('compactSidebarDesc') },
          { key: 'antigravityComposer', title: t('antigravityComposerTitle'), desc: t('antigravityComposerDesc') },
          { key: 'modelBrandIcons', title: t('modelBrandIconsTitle'), desc: t('modelBrandIconsDesc') },
          { key: 'antigravityIcons', title: t('antigravityIconsTitle'), desc: t('antigravityIconsDesc') },
          { key: 'antigravityFonts', title: t('antigravityFontsTitle'), desc: t('antigravityFontsDesc') },
          { key: 'antigravityMarkdown', title: t('antigravityMarkdownTitle'), desc: t('antigravityMarkdownDesc') },
          { key: 'dotRail', title: t('dotRailTitle'), desc: t('dotRailDesc') },
          { key: 'monoSend', title: t('monoSendTitle'), desc: t('monoSendDesc') },
        ];

        const motionItems = ['motionEnabled', 'messageMotion', 'smoothCaret', 'holidaySnow'].map(key => ({
          key, title: t(`${key}Title`), desc: t(`${key}Desc`),
        }));
        const renderItem = (item) => {
          const checked = Boolean(prefs[item.key]);
          const disabled = item.key !== 'motionEnabled' && motionItems.includes(item) && !prefs.motionEnabled;
          return h('div', { key: item.key, className: 'ag-theme-settings-item' },
            h('div', { className: 'ag-theme-settings-copy' },
              h('span', { className: 'ag-theme-settings-item-title' }, item.title),
              h('span', { className: 'ag-theme-settings-item-desc' }, item.desc)),
            h('button', {
              type: 'button', role: 'switch', className: 'ag-theme-switch',
              'aria-checked': checked, 'aria-label': item.title, disabled,
              onClick: () => { controller.set({ [item.key]: !checked }); },
            }, h('span', { className: 'ag-theme-switch-thumb', 'aria-hidden': 'true' })));
        };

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
            items.map(renderItem),
          ),
          h('h3', { className: 'ag-theme-motion-heading' }, t('motionTitle')),
          h('div', { className: 'ag-theme-settings-desc' }, t('motionDesc')),
          h('div', { className: 'ag-theme-settings-list' }, motionItems.map(renderItem)),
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
        const iconSprite = createIconSpriteController();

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
            styleEl.textContent = `${buildFontFaceCss()}\n${THEME_CSS}`;
            document.head.append(styleEl);
          }
          const disposeTabOverflow = installDockkitTabOverflowSync();
          const unsubPrefs = controller.subscribe((next) => {
            applyRootAttributes(next);
            disposeTabOverflow.sync?.();
          });
          return () => {
            unsubPrefs();
            disposeTabOverflow();
            if (styleEl && styleEl.parentNode) styleEl.remove();
            clearRootAttributes();
          };
        }, 'antigravity-theme: stylesheet and root attributes');

        // 4. Replace shared sidebar/toolbar icon symbols cleanly and restore on dispose.
        ctx.effect(() => {
          let observer = null;
          const syncIcons = () => {
            if (controller.get().antigravityIcons) iconSprite.applyIcons();
            else iconSprite.restoreIcons();
          };
          syncIcons();
          if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined' && document.body) {
            observer = new MutationObserver(() => {
              if (controller.get().antigravityIcons) iconSprite.applyIcons();
            });
            observer.observe(document.body, { childList: true, subtree: false });
          }
          const offTheme = typeof ctx.on === 'function'
            ? ctx.on('theme/change', () => { syncIcons(); })
            : () => {};
          const unsubPrefs = controller.subscribe(() => { syncIcons(); });
          return () => {
            unsubPrefs();
            if (typeof offTheme === 'function') offTheme();
            if (observer) observer.disconnect();
            iconSprite.restoreIcons();
          };
        }, 'antigravity-theme: icon sprite replacements');

        // 5. Shadow brand marks and home backdrop cleanly when Clean Brand is enabled.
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

        // 6. Lower sidebar default/minimum width to 250px with collapse/reload memory.
        ctx.effect(() => {
          let disposePolicy = null;

          const mountPolicy = () => {
            if (disposePolicy) return;
            disposePolicy = installSidebarWidthPolicy(ctx);
          };

          const unmountPolicy = () => {
            if (!disposePolicy) return;
            try {
              disposePolicy();
            } catch {
              // Ignore teardown errors during shutdown.
            }
            disposePolicy = null;
          };

          if (controller.get().compactSidebar) mountPolicy();
          const unsub = controller.subscribe((next) => {
            if (next.compactSidebar) mountPolicy();
            else unmountPolicy();
          });

          return () => {
            unsub();
            unmountPolicy();
          };
        }, 'antigravity-theme: sidebar width policy');

        // 7. The session overlay is additive. The native picker owns every interactive slot.
        ctx.inject?.(['modelDirectories'], (scope) => {
          scope.effect(() => {
            let release = null;
            const sync = ({ modelBrandIcons }) => {
              if (modelBrandIcons && !release) {
                release = scope.slots.inject('conversation.input.overlay', () =>
                  safeRegister(scope, {
                    name: 'conversation.input.overlay',
                    id: 'antigravity-model-artwork',
                    inject: sessionId => ({ hooks: { modelDirectory: scope.modelDirectories.directoryFor(sessionId).store } }),
                  }, ModelIconStyles));
              } else if (!modelBrandIcons && release) {
                release();
                release = null;
              }
            };
            sync(controller.get());
            const unsubscribe = controller.subscribe(sync);
            return () => {
              unsubscribe();
              release?.();
            };
          }, 'antigravity-theme: model brand icons');
        });

        // Motion entries share the resident composer lifetime and remain additive.
        ctx.effect(() => {
          const releases = new Map();
          const sessionQueues = new WeakMap();

          /** Keep only request ids across tab or conversation switches, for the lifetime of this session. */
          function arrivalProps(sessionId) {
            const arrivalSource = ctx.get?.('sessions')?.binding(sessionId)?.session;
            if (!arrivalSource) return {};
            if (!sessionQueues.has(arrivalSource)) sessionQueues.set(arrivalSource, new Map());
            return { arrivalSource, queuedRequests: sessionQueues.get(arrivalSource) };
          }

          const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
          const sync = () => {
            const prefs = controller.get();
            const active = prefs.motionEnabled && !reduced?.matches && document.visibilityState !== 'hidden';
            const entries = [
              ['messageMotion', MessageArrival, arrivalProps],
              ['smoothCaret', ComposerCaretOverlay],
              ['holidaySnow', ComposerSnow],
            ];
            for (const [key, component, inject] of entries) {
              if (active && prefs[key] && !releases.has(key)) {
                releases.set(key, ctx.slots.inject('conversation.input.overlay', () => safeRegister(ctx, {
                  name: 'conversation.input.overlay', id: `antigravity-${key}`, inject,
                }, component)));
              } else if ((!active || !prefs[key]) && releases.has(key)) {
                releases.get(key)();
                releases.delete(key);
              }
            }
          };
          sync();
          const unsubscribe = controller.subscribe(sync);
          reduced?.addEventListener?.('change', sync);
          document.addEventListener?.('visibilitychange', sync);
          return () => {
            unsubscribe();
            reduced?.removeEventListener?.('change', sync);
            document.removeEventListener?.('visibilitychange', sync);
            for (const release of releases.values()) release();
          };
        }, 'antigravity-theme: conversation motion');

        // 8. Register synchronized live toggles into Settings -> General AND Plugins -> Antigravity theme.
        const SettingsRow = createSettingsRow(controller);
        ctx.slots.inject('settings.general.item', () =>
          safeRegister(ctx, {
            name: 'settings.general.item',
            id: 'antigravity-theme-options',
            order: 12,
            locale: LOCALE_NS,
          }, SettingsRow));
        ctx.slots.inject('plugins.bundle.config', () =>
          safeRegister(ctx, {
            name: 'plugins.bundle.config',
            key: PACKAGE_ID,
            locale: LOCALE_NS,
          }, SettingsRow));
      },
    };
  },
});
