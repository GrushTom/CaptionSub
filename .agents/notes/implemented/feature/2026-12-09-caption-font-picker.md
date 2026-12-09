# Agent Note: 字幕字体改为预设下拉框 + 自定义

Status: implemented

<!--
  【维护提醒】
  1. 现行法律契约：代码重构、改名或路径变更时，同批就地更新事实。禁止把 Decision 改写成另一个决定。
  2. 时态纪律：严禁 ## Proposal / ## Plan / ## Acceptance criteria 等计划态标题；Decision 用现在时（门禁只拒标题）。
  3. 归档契约：只插 Archived: YYYY-MM-DD 紧邻 Status: implemented。互链写在新笔记，不写进归档篇。
-->

## Problem

「字幕样式 / OBS」里的字体字段是自由文本框，用户必须准确输入系统字体名（如 `Microsoft YaHei`）才生效；写错时静默回退到默认字体，用户也不知道本机有哪些可用字体。OBS 输出的字体由这一项决定，输入成本直接落在每个用户身上。

## Decision

- `static/style-panel.js` 的 `fontFamily` 字段从文本输入改为 `<select>`：`system-ui`（显示为「System default」）、Windows / macOS / Linux 常见中文与拉丁字体、日文与韩文字体，末项为「Custom…」（`CUSTOM_FONT` 哨兵值，不落盘）。
- 选中「Custom…」时显示隐藏的文本框并聚焦；输入去空格后非空即写入 `style.fontFamily` 并保存。当前值不在预设列表里（旧自由文本、本机字体、空值）时，`syncFontField()` 自动切到 Custom 并回填文本框；`fill()` 与重置按钮都会同步下拉框和自定义框。
- 新增 i18n 键 `System default` / `Custom…` / `Font name`（zh：系统默认 / 自定义… / 字体名称）；字体专有名词不翻译。服务端校验不变：长度 ≤ 100，拒绝 `;{}<>`。

## Alternatives considered

- **用 `queryLocalFonts()` 枚举本机字体** — 最理想，能列出真正可用的字体；但 `desktop/main.mjs` 的 `setPermissionRequestHandler` 只放行 media / display-capture / clipboard-sanitized-write，该 API 还需要用户手势与安全上下文，各平台支持不一致，失败后仍要回退到静态列表，维护成本高于收益。
- **继续用自由文本** — 零成本且能输入任意字体；但用户必须知道准确字体名，错误不可见，正是本次要解决的体验问题。

## Consequences

- **收益**：常见字体一键可选，输错字体的风险消失；自定义入口保留任意本机字体，旧配置值不会丢失。
- **代价与已知上限**：列表是静态的，新装字体不会自动出现（需走 Custom）；`system-ui` 在不同平台解析不同；列表需要随目标平台与字体可用性维护。

## Verification

`node scripts/check-i18n.mjs` 覆盖新增键；在浏览器或 `npm run desktop` 中手测下拉选择、Custom 输入、语言切换与重置按钮，并确认 OBS 输出应用所选字体。
