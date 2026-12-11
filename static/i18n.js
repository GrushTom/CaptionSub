// UI translations, gettext-style: the English text is the key and a missing
// entry falls back to it. `{name}` placeholders take t()'s vars. Server
// messages stay English.

const LS_UI_LANG = "livesub.uiLang";

// Shown in the Display tab, each in its own language.
export const UI_LANGS = [["en", "English"], ["zh", "简体中文"]];

const LOCALES = {
  zh: {
    "Caption style / OBS": "字幕样式 / OBS",
    "Subtitle appearance": "字幕外观",
    "Choose a look, then adjust every detail or add CSS.": "先选择一种样式，再微调各项设置或添加 CSS。",
    "Style presets": "样式预设",
    "Style mode": "样式模式",
    "Classic mode": "经典模式",
    "Text-only caption designs.": "仅调整文字的样式。",
    "Bubble mode": "气泡模式",
    "Speech bubbles and illustrated caption panels.": "提供多种对话气泡和插画对话面板。",
    "Classic outline": "经典描边",
    "High contrast with a familiar live-caption look.": "经典直播字幕效果，文字清晰醒目。",
    "Clean": "简洁",
    "Lightweight text with a soft, compact panel.": "轻量文字搭配柔和紧凑的底板。",
    "Broadcast": "直播演播室",
    "Bold color and a clear rounded backdrop.": "醒目配色搭配清晰圆角底板。",
    "Cinema": "影院",
    "Terminal": "命令提示行",
    "Square monospace lettering with a soft green glow.": "方正的等宽文字，带有柔和的绿色光效。",
    "Comic Bubble": "漫画对话框",
    "The built-in white comic speech bubble.": "保留白底黑边的漫画对话框样式。",
    "Group Chat Bubble": "群聊气泡",
    "The pale blue chat bubble with a group avatar.": "浅蓝群聊气泡并带有群聊头像。",
    "First Snow Letter": "初雪来信",
    "An icy blue letter panel with soft snowy accents.": "冰蓝信笺面板，点缀轻柔雪花。",
    "Honey Pudding": "蜂蜜布丁",
    "A warm custard panel with caramel edging.": "蜂蜜布丁色面板，搭配焦糖边缘。",
    "Mint Soda": "薄荷汽水",
    "A fresh mint panel dotted with soda bubbles.": "清新薄荷绿面板，点缀汽水泡泡。",
    "Moonlit Letter": "月夜来信",
    "A midnight blue letter panel with a golden moon.": "午夜蓝信笺面板，点缀金色月牙。",
    "Sakura Story": "樱雨物语",
    "A soft pink panel with falling cherry blossoms.": "柔粉色面板，点缀飘落的樱花。",
    "Starrail Protocol": "星轨协议",
    "A deep-space panel traced with signal lines.": "深空主题面板，勾勒信号光线。",
    "Strawberry Cream": "草莓奶油",
    "A creamy pink panel with a soft berry edge.": "奶油粉色面板，搭配柔和莓果边缘。",
    "Warm subtitles with a crisp dark outline.": "暖色字幕搭配清晰的深色描边。",
    "A live caption": "实时字幕",
    "Translation sample": "译文示例",
    "Typography": "字体与字号",
    "Color and shape": "颜色与形状",
    "Placement and layout": "位置与排版",
    "Visibility and timing": "显示与时长",
    "Corner radius (px)": "圆角半径（像素）",
    "Custom CSS": "自定义 CSS",
    "CSS selectors are shared by the main captions, preview, pop-out and OBS. Use .caption-card, .caption-card .caption-source and .caption-card .caption-translation.": "CSS 选择器会同时作用于主界面、预览、弹出字幕窗和 OBS。可使用 .caption-card、.caption-card .caption-source 和 .caption-card .caption-translation。",
    "Custom caption CSS": "自定义字幕 CSS",
    "OBS browser source": "OBS 浏览器来源",
    "Use 1920 × 1080 with a transparent background. Keep CaptionSub running while capturing.": "将画布设为 1920 × 1080 并保持背景透明。采集字幕期间请保持 CaptionSub 运行。",
    "Main font": "主字体",
    "Translation font": "译文字体",
    "System default": "系统默认",
    "Custom…": "自定义…",
    "Font name": "字体名称",
    "Search fonts": "搜索字体",
    "Load installed fonts": "读取本机字体",
    "This browser can't list installed fonts.": "此浏览器无法读取本机字体列表。",
    "Found {count} installed fonts.": "已读取 {count} 种本机字体。",
    "Couldn't access installed fonts.": "无法访问本机字体。",
    "Font weight": "字重",
    "Source size": "原文字号",
    "Translation size": "译文字号",
    "Source color": "原文颜色",
    "Translation color": "译文颜色",
    "Stroke width": "描边宽度",
    "Stroke color": "描边颜色",
    "Background color": "背景颜色",
    "Background opacity": "背景透明度",
    "Maximum lines": "每句最大行数",
    "Maximum width (%)": "最大宽度 (%)",
    "Edge offset (px)": "距边缘 (px)",
    "Vertical position": "垂直位置",
    "Alignment": "对齐方式",
    "Show source": "显示原文",
    "Show translation": "显示译文",
    "Line order": "原译文顺序",
    "History sentences": "保留历史句数",
    "Hide after (seconds, 0 = never)": "隐藏延迟（秒，0 为不隐藏）",
    "Top": "顶部",
    "Bottom": "底部",
    "Left": "左对齐",
    "Center": "居中",
    "Right": "右对齐",
    "Source first": "原文在上",
    "Translation first": "译文在上",
    "Copy OBS URL": "复制 OBS 地址",
    "Copied": "已复制",
    "Reset style": "恢复默认样式",
    "Saved": "已保存",
    "Save failed": "保存失败",
    "OBS browser source: 1920 × 1080, transparent background. Keep CaptionSub running and start recognition.": "OBS 浏览器来源设为 1920 × 1080，背景透明。请保持 CaptionSub 运行并开始识别。",
    "CaptionSub by GrushTom": "CaptionSub · 作者 GrushTom",
    "Preview": "预览",
    "Select and copy the URL manually.": "请选中地址手动复制。",
    "Switch to light theme": "切换到浅色主题",
    "Switch to dark theme": "切换到深色主题",

    // Toolbar
    "Start": "开始",
    "Stop": "停止",
    "Audio source": "音频来源",
    "Mic": "麦克风",
    "Tab": "标签页",
    "System audio": "系统声音",
    "audio level": "音量",
    "Settings": "设置",
    "Close": "关闭",
    "Recent captions": "最近字幕",
    "Caption monitor": "字幕监看",
    "Recognizing": "正在识别",
    "Show captions in an always-on-top window": "在置顶小窗中显示字幕",
    "Pop out": "弹出",
    "Clear": "清空",
    "Captions are in the pop-out window.": "字幕正显示在弹出窗口中。",
    "Bring back": "收回",
    "Click-through": "鼠标穿透",

    // Status line
    "idle": "空闲",
    "listening": "正在听",
    "connecting…": "正在连接…",
    "reconnecting…": "正在重连…",
    "disconnected": "已断开",
    "disconnected, retrying in {s}s…": "已断开，{s} 秒后重试…",
    "error: {message}": "错误：{message}",
    "error: {message}; retrying in {s}s…": "错误：{message}；{s} 秒后重试…",
    "requesting mic…": "正在请求麦克风…",
    "pick a tab/window with audio…": "请选择一个有声音的标签页…",
    "starting system audio capture…": "正在开始采集系统声音…",
    "no speech-to-text backend configured": "没有可用的语音识别后端",
    "download the speech-to-text model first": "请先下载语音识别模型",
    "download the translation models first": "请先下载翻译模型",
    "Tab capture isn't supported in this browser.": "此浏览器不支持标签页音频采集。",
    "No audio track delivered.": "没有收到音频。",
    "Firefox on Linux Wayland can't capture tab audio. Try Chrome or Chromium, or route system audio through a PipeWire virtual mic and use Mic.":
      "Linux Wayland 上的 Firefox 无法采集标签页音频。请改用 Chrome 或 Chromium，或者把系统音频接到 PipeWire 虚拟麦克风后使用“麦克风”。",
    "Pick a tab (not “Entire screen” or “Window”) and turn on “Share tab audio”.":
      "请选择一个标签页（不要选“整个屏幕”或“窗口”），并勾选“分享标签页音频”。",
    "Couldn't capture system audio. On Linux it needs PulseAudio or PipeWire with pipewire-pulse; otherwise route a monitor into a virtual mic and use Mic.":
      "无法采集系统声音。Linux 上需要 PulseAudio，或带 pipewire-pulse 的 PipeWire；否则请把 monitor 接到虚拟麦克风后使用“麦克风”。",

    // Settings tabs
    "Session": "会话",
    "Backends": "后端",
    "Display": "显示",

    // Session tab
    "Source language": "源语言",
    "Recognized languages": "识别语言",
    "Leave all unchecked to use the source language setting. With a filter active, the monitor shows live drafts, and each subtitle segment is checked before translation.": "不勾选语言时使用源语言设置。启用筛选后，监看区会实时显示识别草稿，每段字幕通过语言检查后才会翻译。",
    "OBS language filter output": "OBS 语言筛选输出",
    "Only show captions that pass the language filter": "仅显示通过语言筛选的字幕",
    "Unconfirmed speech stays out of OBS. Captions appear after the sentence passes the language check.": "语言确认前不向 OBS 输出文字。整句通过语言检查后才显示。",
    "Show live captions in OBS before language confirmation": "语言确认前在 OBS 实时显示字幕",
    "Captions appear as speech is recognized and are removed if the language is not selected.": "识别到文字后立即显示；如果语言未勾选，则撤回字幕。",
    "No captions yet": "暂无字幕",
    "Close pop-out": "关闭弹出窗口",
    "Auto-detect": "自动检测",
    "Chinese": "中文",
    "English": "英语",
    "Japanese": "日语",
    "Korean": "韩语",
    "Spanish": "西班牙语",
    "French": "法语",
    "German": "德语",
    "Italian": "意大利语",
    "Portuguese": "葡萄牙语",
    "Russian": "俄语",
    "Arabic": "阿拉伯语",
    "Vietnamese": "越南语",
    "Thai": "泰语",
    "Hindi": "印地语",
    "Indonesian": "印度尼西亚语",
    "Turkish": "土耳其语",
    "Dutch": "荷兰语",
    "Polish": "波兰语",
    "Cantonese": "粤语",
    "Czech": "捷克语",
    "Danish": "丹麦语",
    "Filipino": "菲律宾语",
    "Finnish": "芬兰语",
    "Icelandic": "冰岛语",
    "Malay": "马来语",
    "Norwegian": "挪威语",
    "Swedish": "瑞典语",
    "Ukrainian": "乌克兰语",
    "Target language": "目标语言",
    "Topic for research": "调研主题",
    "optional": "可选",
    "e.g. μ's Final Live concert; ICASSP 2026 keynote; FromSoftware Elden Ring stream":
      "例如：μ's Final Live 演唱会；ICASSP 2026 主题演讲；FromSoftware《艾尔登法环》直播",
    "Research": "调研",
    "Fills in Scene and Glossary from a web search.": "通过网页搜索自动填写场景说明和术语表。",
    "Scene summary": "场景说明",
    "e.g. Live concert by Japanese idol group μ's; use casual Chinese fan-slang and preserve idol terminology like 推し / ペンライト.":
      "例如：日本偶像组合 μ's 的演唱会；用轻松的中文饭圈用语，保留 推し / ペンライト 等偶像术语。",
    "Notes for the translator: setting, tone, style.": "给翻译的说明：场合、语气、风格。",
    "Glossary": "术语表",
    "Names and terms in the source language, comma-separated.": "源语言中的人名和术语，用逗号分隔。",
    "Type a topic first.": "请先填写调研主题。",
    "Researching (may take 5–15s)…": "正在调研（需要 5–15 秒）…",
    " via {backend}": "（{backend}）",
    "Search engine": "搜索引擎",
    "Google Search (Gemini)": "Google 搜索（Gemini）",
    "Claude web search": "Claude 网页搜索",
    "DeepSeek web search": "DeepSeek 网页搜索",
    " (1 web search)": "（1 次网页搜索）",
    " ({n} web searches)": "（{n} 次网页搜索）",
    "Generated{via}: scene ({scene} chars) + glossary ({glossary} chars){searches}. Edit below as needed.":
      "已生成{via}：场景说明 {scene} 字，术语表 {glossary} 字{searches}。可在下方修改。",
    "Failed: {error}": "失败：{error}",

    // Backends tab
    "Speech-to-text backend": "语音识别后端",
    "Translation backend": "翻译后端",
    "(none configured)": "（未配置）",
    "{label} — not downloaded": "{label}（未下载）",
    // Backend labels from /api/backends
    "Qwen (small, local)": "Qwen（小，本地）",
    "Qwen (large, local)": "Qwen（大，本地）",
    "Voxtral (local)": "Voxtral（本地）",
    "Qwen ASR (Cloud)": "Qwen ASR（云端）",
    "None (transcript only)": "无（仅转写）",
    "Local translation": "本地翻译",
    "Speech-to-text models": "语音识别模型",
    "Translation models": "翻译模型",
    "The scene summary is only used with LLM translation (Claude, DeepSeek, Gemini, …).":
      "场景说明只在使用大模型翻译（Claude、DeepSeek、Gemini 等）时生效。",
    "These are only used with LLM translation (Claude, DeepSeek, Gemini, …).":
      "以下各项只在使用大模型翻译（Claude、DeepSeek、Gemini 等）时生效。",
    "Downloads go to {dir}": "下载位置：{dir}",
    "Ready": "就绪",
    "Ready — from {env}": "就绪（来自 {env}）",
    "{env} points to a missing directory: {dir}": "{env} 指向的目录不存在：{dir}",
    "Downloading {pct}% · {done} / {size}": "正在下载 {pct}% · {done} / {size}",
    "Downloading {pct}% of {size}…": "正在下载 {pct}%，共 {size}…",
    "Downloaded — loading…": "已下载，正在加载…",
    "Download failed: {error}": "下载失败：{error}",
    "Partly downloaded · {pct}% of {size}": "已下载一部分 · {pct}%，共 {size}",
    "Not downloaded yet · {size}": "尚未下载 · {size}",
    "Paused at {pct}%": "已暂停，{pct}%",
    "Not downloaded": "未下载",
    "Download": "下载",
    "Resume": "继续",
    "Retry": "重试",
    "Cancel": "取消",
    "Delete": "删除",
    "Delete {label} ({size})?": "删除 {label}（{size}）？",
    "{label}: latency vs. CPU": "{label}：延迟与 CPU 占用",
    "{label}: device": "{label}：运行设备",
    "Lower latency": "延迟更低",
    "Lower CPU": "CPU 更省",
    // Local translation
    "No local model translates into “{lang}”.": "没有能译成“{lang}”的本地模型。",
    "No local model translates from {lang}.": "没有能翻译{lang}的本地模型。",
    "No local models for {src} → {tgt}.": "没有 {src} → {tgt} 的本地模型。",
    "With Auto-detect, each sentence's language is guessed from its script (Latin script counts as English), and only languages with downloaded models are translated. Pick the source language to download its models.":
      "自动检测时按文字判断每句的语言（拉丁字母一律当作英语），只翻译已下载模型的语言。选定源语言后即可下载对应模型。",
    "Source and target are the same language: captions show the transcript.": "源语言和目标语言相同，字幕直接显示转写。",
    "Translation models for {path} ({size})": "需要 {path} 的翻译模型（{size}）",
    "Models from Firefox: {path}": "模型来自 Firefox：{path}",
    "API keys go in .env in the settings folder; after editing it, restart the server.":
      "API key 写在设置文件夹里的 .env 中；改完后重启服务。",
    "Open settings folder": "打开设置文件夹",
    "Restart server": "重启服务",

    // Display tab
    "Interface language": "界面语言",
    "Follow browser": "跟随浏览器",
    "Follow system": "跟随系统",
    "Large captions": "大字幕",
    "For viewing from a distance.": "适合远距离观看。",
    "Debug mode": "调试模式",
    "Diagnostic badges and extra, less tested source languages.": "显示诊断指标，并提供更多尚未充分测试的源语言。",

    // Welcome card
    "Speech-to-text isn't available": "语音识别不可用",
    "QWEN_ASR_BIN in .env points to a missing file. Fix or remove it, then restart livesub.":
      ".env 中的 QWEN_ASR_BIN 指向的文件不存在。请修正或删除它，然后重启 livesub。",
    "Local speech-to-text isn't supported on this computer yet. Add a cloud API key (e.g. DASHSCOPE_API_KEY) to .env and restart livesub.":
      "这台电脑暂不支持本地语音识别。请在 .env 中添加一个云端 API key（例如 DASHSCOPE_API_KEY），然后重启 livesub。",
    "Details: {reason}.": "详情：{reason}。",
    "The desktop app reads .env from its settings folder: {open}, then Settings → Restart server.":
      "桌面版从设置文件夹读取 .env：{open}，改完后点 设置 → 重启服务。",
    "open it": "打开文件夹",
    "Download a speech model": "下载语音模型",
    "Runs offline on this computer. Pick one:": "在本机离线运行。选择一个：",
    "Runs offline on this computer.": "在本机离线运行。",
    "Standard": "标准",
    "Fast, runs on most computers.": "速度快，大多数电脑都能运行。",
    "High accuracy": "高精度",
    "More accurate, needs a fast computer.": "更准确，需要性能较好的电脑。",
    "recommended": "推荐",
    "{env} in .env points to a missing directory: {dir}": ".env 中的 {env} 指向的目录不存在：{dir}",
    "{size} · Downloaded": "{size} · 已下载",
    "Use": "使用",
    "Paused at {pct}% · {size}": "已暂停，{pct}% · {size}",
    "Ready to caption": "准备就绪",
    "Pick {mic}, or {tab} for a browser tab (turn on “Share tab audio”).":
      "选择{mic}，或选择{tab}来采集浏览器标签页的声音（勾选“分享标签页音频”）。",
    "Pick {mic}, or {system} for the sound this computer plays.": "选择{mic}，或选择{system}来采集这台电脑播放的声音。",
    "Press {start}.": "点击{start}。",
    "For better translations, add the topic and key names in {link}.": "在{link}中填写主题和关键名词，翻译会更准确。",
    "Settings → Session": "设置 → 会话",
    "Speech-to-text: {asr}": "语音识别：{asr}",
    "Translation: off": "翻译：关闭",
    "Translation: {tr} · {src} → {tgt}": "翻译：{tr} · {src} → {tgt}",
  },
};

let dict = null;

export function savedUiLang() {
  return localStorage.getItem(LS_UI_LANG) || "auto";
}

// "auto": the first of the preferred languages we have (any Chinese gets the
// zh table), the system's in the desktop app, else the browser's.
function autoLang() {
  const prefs = window.livesub?.languages?.length ? window.livesub.languages
    : navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const l of prefs) {
    const m = /^(zh|en)(?:[-_.@]|$)/i.exec(l);
    if (m) return m[1].toLowerCase();
  }
  return "en";
}

export function setUiLang(pref) {
  localStorage.setItem(LS_UI_LANG, pref);
  const lang = pref === "auto" ? autoLang() : pref;
  dict = LOCALES[lang] || null;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  applyI18n(document);
}

export function t(msg, vars) {
  const s = dict?.[msg] ?? msg;
  return vars ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m)) : s;
}

// Like t(), but placeholders may be DOM nodes: returns the pieces to append.
export function tNodes(msg, nodes) {
  return t(msg).split(/(\{\w+\})/).filter(Boolean)
    .map((p) => (/^\{\w+\}$/.test(p) && p.slice(1, -1) in nodes ? nodes[p.slice(1, -1)] : p));
}

// Markup text: data-i18n for the element's text, data-i18n-title /
// -placeholder / -aria-label for attributes. The English is kept in the data
// attribute, so switching back needs no reload.
export function applyI18n(root) {
  for (const el of root.querySelectorAll("[data-i18n]")) {
    if (!el.dataset.i18n) el.dataset.i18n = el.textContent.trim();
    el.textContent = t(el.dataset.i18n);
  }
  for (const attr of ["title", "placeholder", "aria-label"]) {
    for (const el of root.querySelectorAll(`[data-i18n-${attr}]`)) {
      const key = el.getAttribute(`data-i18n-${attr}`) || el.getAttribute(attr);
      el.setAttribute(`data-i18n-${attr}`, key);
      el.setAttribute(attr, t(key));
    }
  }
}
