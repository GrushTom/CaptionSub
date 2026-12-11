// Style renderer adapted from CaptionDuo (MIT), coolgenerator,
// and caption skins adapted from NowSub! (Apache-2.0), itorr.

const SVG_NS = "http://www.w3.org/2000/svg";
const assetUrl = (rel) => new URL(rel, import.meta.url).href;

export const NOWSUB_SKINS = {
  "comic-bubble": { kind: "comic-bubble" },
  "group-chat": {
    kind: "image",
    src: assetUrl("./skins/group-chat/dialogue.png"),
    fill: true,
    slices: [0.21, 0.51, 0.21, 0.42],
  },
  "first-snow": {
    kind: "image",
    src: assetUrl("./skins/first-snow/dialogue.webp"),
    fill: true,
    slices: [0.21, 0.46, 0.24, 0.48],
  },
  "honey-pudding": {
    kind: "image",
    src: assetUrl("./skins/honey-pudding/dialogue.webp"),
    fill: true,
    slices: [0.21, 0.51, 0.21, 0.42],
  },
  "mint-soda": {
    kind: "image",
    src: assetUrl("./skins/mint-soda/dialogue.webp"),
    fill: true,
    slices: [0.21, 0.51, 0.21, 0.42],
  },
  "moon-letter": {
    kind: "image",
    src: assetUrl("./skins/moon-letter/dialogue.webp"),
    fill: true,
    slices: [0.21, 0.51, 0.21, 0.42],
  },
  "sakura-story": {
    kind: "image",
    src: assetUrl("./skins/sakura-story/dialogue.webp"),
    fill: false,
    slices: [0.25, 0, 0.15, 0],
  },
  "starrail-protocol": {
    kind: "image",
    src: assetUrl("./skins/starrail-protocol/dialogue.webp"),
    fill: true,
    slices: [0.21, 0.51, 0.21, 0.42],
  },
  "strawberry-milk": {
    kind: "image",
    src: assetUrl("./skins/strawberry-milk/dialogue.webp"),
    fill: false,
    slices: [0.19, 0, 0.14, 0],
  },
};

const imageCache = new Map();
const stageState = new WeakMap();
let svgFilterSeq = 0;

function getSkinImage(src, stage) {
  let entry = imageCache.get(src);
  if (!entry) {
    const img = new Image();
    entry = { img, loaded: false, waiters: new Set() };
    img.onload = () => {
      entry.loaded = true;
      for (const waitingStage of entry.waiters) renderStageSkins(waitingStage);
      entry.waiters.clear();
    };
    img.onerror = () => {
      if (imageCache.get(src) === entry) imageCache.delete(src);
    };
    img.src = src;
    if (img.complete && img.naturalWidth > 0) entry.loaded = true;
    imageCache.set(src, entry);
  }
  if (entry.loaded && entry.img.naturalWidth > 0) return entry.img;
  if (stage) entry.waiters.add(stage);
  return null;
}

function rgba(hex, alpha) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || "");
  if (!m) return `rgba(0,0,0,${alpha})`;
  const n = parseInt(m[1], 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${alpha})`;
}

function strokeParts(width, color) {
  const parts = [];
  for (let i = 0; width > 0 && i < 16; i++) {
    const a = (2 * Math.PI * i) / 16;
    parts.push(`${(Math.cos(a) * width).toFixed(2)}px ${(Math.sin(a) * width).toFixed(2)}px 0 ${color}`);
  }
  return parts;
}

function strokeShadow(width, color) {
  const parts = strokeParts(width, color);
  parts.push("0 3px 8px rgba(0,0,0,.55)");
  return parts.join(",");
}

function textStrokeOnly(width, color) {
  const parts = strokeParts(width, color);
  return parts.length ? parts.join(",") : "none";
}

function roundCorner(prev, cur, next, r) {
  const vp = { x: prev.x - cur.x, y: prev.y - cur.y };
  const vn = { x: next.x - cur.x, y: next.y - cur.y };
  const lp = Math.hypot(vp.x, vp.y) || 1;
  const ln = Math.hypot(vn.x, vn.y) || 1;
  const rr = Math.min(r, lp * 0.45, ln * 0.45);
  return {
    back: { x: cur.x + (vp.x / lp) * rr, y: cur.y + (vp.y / lp) * rr },
    fwd: { x: cur.x + (vn.x / ln) * rr, y: cur.y + (vn.y / ln) * rr },
  };
}

const fmt = (n) => n.toFixed(2);

function drawComicBubble(card, bg, style) {
  const w = card.offsetWidth;
  const h = card.offsetHeight;
  if (w <= 0 || h <= 0) return;

  bg.querySelector(".caption-skin-canvas")?.remove();
  const doc = card.ownerDocument;
  let svg = bg.querySelector(".caption-bubble-svg");
  let path;
  let disp;
  if (!svg) {
    const filterId = `caption-roughen-${++svgFilterSeq}`;
    svg = doc.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "caption-bubble-svg");
    svg.setAttribute("aria-hidden", "true");
    const defs = doc.createElementNS(SVG_NS, "defs");
    const filter = doc.createElementNS(SVG_NS, "filter");
    filter.setAttribute("id", filterId);
    filter.setAttribute("x", "-6%");
    filter.setAttribute("y", "-6%");
    filter.setAttribute("width", "112%");
    filter.setAttribute("height", "112%");
    const turb = doc.createElementNS(SVG_NS, "feTurbulence");
    turb.setAttribute("type", "fractalNoise");
    turb.setAttribute("baseFrequency", "0.009");
    turb.setAttribute("numOctaves", "2");
    turb.setAttribute("seed", "5");
    disp = doc.createElementNS(SVG_NS, "feDisplacementMap");
    disp.setAttribute("in", "SourceGraphic");
    disp.setAttribute("scale", "1.4");
    filter.append(turb, disp);
    defs.append(filter);
    path = doc.createElementNS(SVG_NS, "path");
    path.setAttribute("filter", `url(#${filterId})`);
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute("stroke-linecap", "round");
    svg.append(defs, path);
    bg.append(svg);
  } else {
    path = svg.querySelector("path");
    disp = svg.querySelector("feDisplacementMap");
  }

  // Exact comic speech bubble geometry from NowSub! skins/bubble/web/bubble.html.
  const unit = Math.max(0.45, Math.min(1, w / 420, h / 110));
  const PAD_OUT = Math.ceil(30 * unit);
  const TAIL_H = 44 * unit;
  const TIP_OFFX = 22 * unit;
  const TAIL_W = 68 * unit;
  const TAIL_CORNER = 16 * unit;
  const rawStroke = Number(style?.strokeWidth);
  const STROKE_W = Math.max(0, (Number.isFinite(rawStroke) ? rawStroke : 4.5) * 2 * unit);

  const cx = w / 2;
  const rMarginRoom = (w - TAIL_W) / 2 - TAIL_CORNER - 4;
  const R = Math.max(0, Math.min(h / 2, rMarginRoom, 120 * unit));

  const rightAttach = { x: cx + TAIL_W / 2, y: h };
  const leftAttach = { x: cx - TAIL_W / 2, y: h };
  const tip = { x: cx - TIP_OFFX, y: h + TAIL_H };

  const prevOfRA = { x: w - R, y: h };
  const nextOfLA = { x: R, y: h };
  const ra = roundCorner(prevOfRA, rightAttach, tip, TAIL_CORNER);
  const tp = roundCorner(rightAttach, tip, leftAttach, TAIL_CORNER);
  const la = roundCorner(tip, leftAttach, nextOfLA, TAIL_CORNER);

  const d = [
    `M ${fmt(R)} 0`,
    `L ${fmt(w - R)} 0`,
    `A ${fmt(R)} ${fmt(R)} 0 0 1 ${fmt(w)} ${fmt(R)}`,
    `L ${fmt(w)} ${fmt(h - R)}`,
    `A ${fmt(R)} ${fmt(R)} 0 0 1 ${fmt(w - R)} ${fmt(h)}`,
    `L ${fmt(ra.back.x)} ${fmt(ra.back.y)}`,
    `Q ${fmt(rightAttach.x)} ${fmt(rightAttach.y)} ${fmt(ra.fwd.x)} ${fmt(ra.fwd.y)}`,
    `L ${fmt(tp.back.x)} ${fmt(tp.back.y)}`,
    `Q ${fmt(tip.x)} ${fmt(tip.y)} ${fmt(tp.fwd.x)} ${fmt(tp.fwd.y)}`,
    `L ${fmt(la.back.x)} ${fmt(la.back.y)}`,
    `Q ${fmt(leftAttach.x)} ${fmt(leftAttach.y)} ${fmt(la.fwd.x)} ${fmt(la.fwd.y)}`,
    `L ${fmt(R)} ${fmt(h)}`,
    `A ${fmt(R)} ${fmt(R)} 0 0 1 0 ${fmt(h - R)}`,
    `L 0 ${fmt(R)}`,
    `A ${fmt(R)} ${fmt(R)} 0 0 1 ${fmt(R)} 0`,
    "Z",
  ].join(" ");

  const totalW = w + PAD_OUT * 2;
  const totalH = h + TAIL_H + PAD_OUT * 2;
  svg.setAttribute("width", String(totalW));
  svg.setAttribute("height", String(totalH));
  svg.setAttribute("viewBox", `${-PAD_OUT} ${-PAD_OUT} ${totalW} ${totalH}`);
  svg.style.left = `${-PAD_OUT}px`;
  svg.style.top = `${-PAD_OUT}px`;
  if (disp) disp.setAttribute("scale", (1.4 * unit).toFixed(2));
  path.setAttribute("d", d);
  path.setAttribute("fill", style?.bgColor || "#ffffff");
  path.setAttribute("stroke", style?.strokeColor || "#000000");
  path.setAttribute("stroke-width", STROKE_W.toFixed(2));
  card.style.setProperty("--bubble-tail-h", `${Math.ceil(TAIL_H + STROKE_W * 0.5)}px`);
}

function drawFillSlices(ctx, image, width, height, slices, maxCornerScale) {
  const { naturalWidth, naturalHeight } = image;
  const scale = Math.min(width / naturalWidth, height / naturalHeight, maxCornerScale);
  const left = Math.round(naturalWidth * (slices?.[0] ?? 0.21));
  const top = Math.round(naturalHeight * (slices?.[1] ?? 0.51));
  const right = Math.round(naturalWidth * (slices?.[2] ?? 0.21));
  const bottom = Math.min(naturalHeight - top - 1, Math.round(naturalHeight * (slices?.[3] ?? 0.42)));
  const sourceX = [0, left, naturalWidth - right, naturalWidth];
  const sourceY = [0, top, naturalHeight - bottom, naturalHeight];
  const targetX = [0, Math.round(left * scale), width - Math.round(right * scale), width];
  const targetY = [0, Math.round(top * scale), height - Math.round(bottom * scale), height];
  for (let y = 0; y < 3; y++) {
    for (let x = 0; x < 3; x++) {
      const w = targetX[x + 1] - targetX[x];
      const h = targetY[y + 1] - targetY[y];
      const sw = sourceX[x + 1] - sourceX[x];
      const sh = sourceY[y + 1] - sourceY[y];
      if (w <= 0 || h <= 0 || sw <= 0 || sh <= 0) continue;
      ctx.drawImage(image, sourceX[x], sourceY[y], sw, sh, targetX[x], targetY[y], w, h);
    }
  }
}

function drawCompactSlices(ctx, image, width, height, slices) {
  const { naturalWidth, naturalHeight } = image;
  const sourceLeft = Math.round(naturalWidth * (slices?.[0] ?? 0.19));
  const sourceRight = Math.round(naturalWidth * (slices?.[2] ?? 0.14));
  const scale = Math.min(height / naturalHeight, (width * 0.64) / (sourceLeft + sourceRight));
  const source = [0, sourceLeft, naturalWidth - sourceRight, naturalWidth];
  const target = [0, Math.round(sourceLeft * scale), width - Math.round(sourceRight * scale), width];
  for (let i = 0; i < 3; i++) {
    const sw = source[i + 1] - source[i];
    const w = target[i + 1] - target[i];
    if (sw > 0 && w > 0) {
      ctx.drawImage(image, source[i], 0, sw, naturalHeight, target[i], 0, w, height);
    }
  }
}

function drawImageSkin(card, bg, skin, stage) {
  bg.querySelector(".caption-bubble-svg")?.remove();
  card.style.removeProperty("--bubble-tail-h");
  const w = card.offsetWidth;
  const h = card.offsetHeight;
  if (w <= 0 || h <= 0) return;

  const doc = card.ownerDocument;
  const view = doc.defaultView || window;
  let canvas = bg.querySelector(".caption-skin-canvas");
  if (!canvas) {
    canvas = doc.createElement("canvas");
    canvas.className = "caption-skin-canvas";
    canvas.setAttribute("aria-hidden", "true");
    bg.append(canvas);
  }

  const dpr = Math.max(1, view.devicePixelRatio || 1);
  const pxW = Math.max(1, Math.round(w * dpr));
  const pxH = Math.max(1, Math.round(h * dpr));
  if (canvas.width !== pxW) canvas.width = pxW;
  if (canvas.height !== pxH) canvas.height = pxH;
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;
  ctx.clearRect(0, 0, pxW, pxH);

  const image = getSkinImage(skin.src, stage);
  if (!image) return;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  if (skin.fill) {
    const fontSize = parseFloat(view.getComputedStyle(card).fontSize) || 44;
    // Cap corner art scale on tall multi-line cards so decorations stay clear of text.
    const maxCornerScale = ((fontSize * 4.6) / image.naturalHeight) * dpr;
    drawFillSlices(ctx, image, pxW, pxH, skin.slices, maxCornerScale);
  } else {
    drawCompactSlices(ctx, image, pxW, pxH, skin.slices);
  }
}

function clearSkinVisuals(card, bg) {
  bg.querySelector(".caption-skin-canvas")?.remove();
  bg.querySelector(".caption-bubble-svg")?.remove();
  card.style.removeProperty("--bubble-tail-h");
}

function renderCardSkin(card, stage, style) {
  const bg = card.querySelector(":scope > .caption-skin-background");
  if (!bg) return;
  const skin = style?.mode === "bubble" ? NOWSUB_SKINS[style.presetId] : null;
  if (!skin) {
    clearSkinVisuals(card, bg);
    return;
  }
  if (skin.kind === "comic-bubble") drawComicBubble(card, bg, style);
  else if (skin.kind === "image") drawImageSkin(card, bg, skin, stage);
}

function observeStageCards(stage, state) {
  const cards = new Set(stage.querySelectorAll(".caption-card"));
  for (const card of state.observed) {
    if (!cards.has(card)) {
      state.resizeObserver?.unobserve(card);
      state.observed.delete(card);
    }
  }
  for (const card of cards) {
    if (!state.observed.has(card)) {
      state.resizeObserver?.observe(card);
      state.observed.add(card);
    }
  }
}

function ensureStageObservers(stage) {
  let state = stageState.get(stage);
  const view = stage.ownerDocument?.defaultView || window;
  if (state && state.view === view) return state;

  if (state) {
    state.mutationObserver?.disconnect();
    state.resizeObserver?.disconnect();
  }

  state = {
    view,
    style: state?.style || null,
    observed: new Set(),
    mutationObserver: null,
    resizeObserver: null,
  };

  if (typeof view.ResizeObserver === "function") {
    state.resizeObserver = new view.ResizeObserver((entries) => {
      for (const entry of entries) {
        renderCardSkin(entry.target, stage, state.style);
      }
    });
  }
  if (typeof view.MutationObserver === "function") {
    const isSkinVisual = (node) =>
      node instanceof view.Element &&
      (node.classList.contains("caption-skin-canvas") || node.classList.contains("caption-bubble-svg"));
    state.mutationObserver = new view.MutationObserver((records) => {
      const hasExternal = records.some((record) => {
        for (const node of record.addedNodes) if (!isSkinVisual(node)) return true;
        for (const node of record.removedNodes) if (!isSkinVisual(node)) return true;
        return false;
      });
      if (!hasExternal) return;
      observeStageCards(stage, state);
      for (const card of state.observed) renderCardSkin(card, stage, state.style);
    });
    state.mutationObserver.observe(stage, { childList: true, subtree: true });
  }

  stageState.set(stage, state);
  return state;
}

function renderStageSkins(stage) {
  const state = stageState.get(stage);
  if (!state) return;
  observeStageCards(stage, state);
  for (const card of state.observed) renderCardSkin(card, stage, state.style);
}

export function syncCaptionSkins(stage) {
  if (!stage) return;
  ensureStageObservers(stage);
  renderStageSkins(stage);
}

export function applyCaptionStyle(root, stage, s) {
  const doc = root.ownerDocument;
  let customStyle = doc.getElementById("captionsub-custom-style");
  if (!customStyle) {
    customStyle = doc.createElement("style");
    customStyle.id = "captionsub-custom-style";
    doc.head.append(customStyle);
  }
  const nextCss = s.customCss || "";
  if (customStyle.textContent !== nextCss) customStyle.textContent = nextCss;
  stage.dataset.mode = s.mode || "classic";
  stage.dataset.preset = s.presetId || "classic";
  const set = (k, v) => root.style.setProperty(k, v);
  const fontStack = (name) => {
    if (name === "system-ui") return `system-ui, "PingFang SC", "Microsoft YaHei", sans-serif`;
    const family = String(name || "Microsoft YaHei").replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    return `"${family}", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`;
  };
  const skinUnit = Math.max(
    16,
    s.showA && s.showB ? Math.max(s.sizeA, s.sizeB) : s.showA ? s.sizeA : s.sizeB,
  );
  set("--font-a", fontStack(s.fontFamilyA || s.fontFamily));
  set("--font-b", fontStack(s.fontFamilyB || s.fontFamilyA || s.fontFamily));
  set("--weight", s.fontWeight);
  set("--size-a", `${s.sizeA}px`);
  set("--size-b", `${s.sizeB}px`);
  set("--skin-unit", `${skinUnit}px`);
  set("--color-a", s.colorA);
  set("--color-b", s.colorB);
  set("--shadow", strokeShadow(s.strokeWidth, s.strokeColor));
  set("--text-stroke", textStrokeOnly(s.strokeWidth, s.strokeColor));
  set("--stroke-width", `${s.strokeWidth}px`);
  set("--stroke-color", s.strokeColor);
  set("--bg", s.bgOpacity > 0 ? rgba(s.bgColor, s.bgOpacity) : "transparent");
  set("--bg-color", s.bgColor || "#000000");
  set("--bg-opacity", Math.max(0, Math.min(1, Number(s.bgOpacity) || 0)));
  set("--radius", `${s.borderRadius ?? 14}px`);
  set("--max-lines", Math.max(1, s.maxLines));
  set("--max-width", `${s.maxWidthPct}%`);
  set("--offset", `${s.bottomOffset}px`);
  stage.classList.toggle("at-top", s.vPos === "top");
  set("--align-items", { left: "flex-start", right: "flex-end" }[s.align] || "center");
  set("--text-align", s.align);
  stage.classList.toggle("hide-a", !s.showA);
  stage.classList.toggle("hide-b", !s.showB);
  stage.classList.toggle("b-top", s.layout === "b-top");

  const state = ensureStageObservers(stage);
  state.style = s;
  const activeSkin = s.mode === "bubble" ? NOWSUB_SKINS[s.presetId] : null;
  if (activeSkin?.kind === "image") getSkinImage(activeSkin.src, stage);
  renderStageSkins(stage);
}
