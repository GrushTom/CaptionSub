# CaptionSub

作者：**GrushTom**。基于 livesub 桌面端，移植 CaptionDuo 的字幕样式与透明 OBS 输出。

## 快速使用

[下载最新版本](https://github.com/GrushTom/CaptionSub/releases/latest)

Windows x64 安装包：`release/CaptionSub-Setup-0.5.6.exe`。免安装运行：`release/win-unpacked/CaptionSub.exe`（保留整个 win-unpacked 文件夹）。

1. 启动 CaptionSub，在「设置 → 后端」选择 Qwen（小，本地），即 **Qwen3-ASR 0.6B**。继续使用 livesub 的共享模型缓存，避免重复下载。Windows 默认模型目录为 `%LOCALAPPDATA%\livesub\models\qwen3-asr-0.6b-q8`。
2. 选择麦克风或系统声音，点击开始。在「设置 → 会话」中勾选希望生成字幕的语言。监看区和弹出窗口实时显示识别草稿，只有通过语言检查的片段才会翻译并进入字幕历史。「OBS 语言筛选输出」默认仅显示通过筛选的字幕，也可切换为先实时显示、筛选失败后撤回。全部不勾选时沿用「源语言」设置，默认自动检测。只需原文时可将翻译后端设为「无翻译」。本地翻译需要对应的语言模型，云翻译需要配置 API 密钥。
3. 「设置 → 字幕样式 / OBS」提供经典模式和气泡模式。经典模式仅调整文字样式，气泡模式提供内置气泡和多种插画面板。选择预设后，可分别设置主字体和译文字体、搜索本机字体，调整字号、颜色、描边、背景、双行顺序、可见性、位置、宽度、行数、历史句数和隐藏延迟，也可添加自定义 CSS。设置自动保存，并应用于主窗口、置顶弹窗和 OBS。
4. 点击「复制 OBS 地址」，在 OBS 添加「浏览器」来源，将地址粘贴到 URL，宽度设为 1920、高度设为 1080。无需窗口捕获或色度抠像。关闭并重新打开浏览器源会同步当前字幕，断线自动重连。
5. 保持 CaptionSub 运行。停止识别或清空会清除 OBS 字幕。多个识别会话同时运行时，OBS 跟随最后开始的会话。

桌面端设置目录：`%APPDATA%/captionsub-desktop`。`captionsub-overlay.json` 保存字幕样式与只读输出令牌；`desktop.json` 保存端口。端口被其他程序占用时会换端口，需要重新复制 OBS 地址。OBS 地址仅允许读取字幕，不允许控制识别、下载模型或读取 API 设置。

自定义本地模型目录：在桌面「设置 → 打开设置文件夹」中的 `.env` 添加 `QWEN_ASR_MODEL_DIR_SMALL=完整模型目录`，然后重启服务。本机默认缓存已能直接识别，不必复制模型。保留 Qwen 1.7B、原有云识别及 Voxtral 配置入口，未增加 CaptionDuo 专属的 sherpa 模型引擎。

## 开发与验证

要求 Node.js >=22.15。`npm install` 后用 `npm run desktop` 启动桌面端，或 `npm start` 启动浏览器版。`npm run desktop:dist -- --win --x64` 构建安装包。

检查：`npm run typecheck`、`node scripts/check-i18n.mjs`、`npm run build`、`node scripts/check-overlay.mjs`。

原 livesub 的 `LIVESUB_*` 环境变量和配置文件格式保持兼容，模型缓存不迁移。字幕样式设置使用独立文件。保留原项目许可，参见 [第三方声明](THIRD_PARTY_NOTICES.md)。
