# Agent Note: 仅转写模式只输出一行原文

Status: implemented

<!--
  【维护提醒】
  1. 现行法律契约：代码重构、改名或路径变更时，同批就地更新事实。禁止把 Decision 改写成另一个决定。
  2. 时态纪律：严禁 ## Proposal / ## Plan / ## Acceptance criteria 等计划态标题；Decision 用现在时（门禁只拒标题）。
  3. 归档契约：只插 Archived: YYYY-MM-DD 紧邻 Status: implemented。互链写在新笔记，不写进归档篇。
-->

## Problem

用户把翻译后端设为「无（仅转写）」后，OBS 浏览器源仍出现两行：识别原文一行，另一行是被当成译文回传的同一句原文，看起来像「说的话 + 没有翻译的原话」。根因在 `src/pipeline.ts` 的 `translateFinal()`：none 分支把句子通过 `translation` 事件镜像回传，`src/overlay.ts` 再把它写进 `dst`，`static/overlay.js` 固定渲染 `src` 与 `dst` 两行。主窗口则用 CSS 隐藏 `transcript`、显示镜像后的译文行，形成同样的重复，且说话过程中镜像尚未到达，屏幕上只剩空行。

## Decision

- `src/pipeline.ts` 的 none 分支只发 `translation_revision` 与 `translation_done`（`final: true, ok: true`），不再发任何 `translation` 文本，并返回空串，历史里也不写入 `[src, src]`。`done` 仍必须发：客户端用 `rev` 与 `revision` 配对，并丢弃过期 `done`。
- `src/overlay.ts` 的快照增加会话级布尔 `translate`（默认 `true`），由 `overlay.session(translateLine)` 在清屏前设置；`src/server.ts` 传入 `translateBackend !== "none"`。`static/overlay.js` 在 `translate === false` 时只渲染 `.line.a`。
- `static/style.css` 在仅转写模式下隐藏 `#caption-stack .translation`、`#caption-flow .translation` 与 `.history-item .dst`，而不是隐藏 `transcript`；被压成窄条的弹出窗媒体查询在仅转写时保留 `.transcript`。
- `ready` 事件带 `translate_backend`，`static/app.js` 收到后写回 `body.dataset.translateBackend`，服务端因后端不可用回退到 none 时布局也正确。
- 遵循 `showA` / `showB`：仅转写时用户仍可用「显示原文」隐藏字幕，不强制显示。

## Alternatives considered

- **保留服务端镜像，只让 OBS 隐藏第二行** — 改动最小，主窗口无需动；但说话过程中镜像只在句子 final 后到达，主窗口会空白，且协议里仍存在翻译内容，违背「不输出翻译内容」。
- **客户端把 `src` 复制到 `dst` 槽，服务端不动** — 不需要改 wire 协议；但主窗口、历史与 OBS 仍然输出两份相同文本，只是换了显示位置。

## Consequences

- **收益**：OBS、主窗口、历史在仅转写时都只出现一行原文；快照多一个字段，旧快照缺省仍按两行渲染，向后兼容。
- **代价与已知上限**：若第三方消费者假设 none 模式必有 `translation` 文本，会失效；主窗口在仅转写时使用 A 行（原文）字号/颜色，与用户此前为 B 行调的样式不同；把「显示原文」关掉时字幕为空，这是用户显式选择。

## Verification

`node scripts/check-overlay.mjs` 覆盖 `translate` 标记与空 `dst`；`npm run typecheck` 通过；界面行为需在浏览器或 `npm run desktop` 中，把翻译后端切到「无（仅转写）」后确认 OBS、主窗口与历史各只有一行原文。
