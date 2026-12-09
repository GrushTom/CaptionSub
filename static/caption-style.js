// Style renderer adapted from CaptionDuo (MIT), coolgenerator.
export function applyCaptionStyle(root, stage, s) {
let style;
function rgba(hex, alpha) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return `rgba(0,0,0,${alpha})`;
  const n = parseInt(m[1], 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${alpha})`;
}

function strokeShadow(width, color) {
  const parts = [];
  for (let i = 0; width > 0 && i < 16; i++) {
    const a = (2 * Math.PI * i) / 16;
    parts.push(`${(Math.cos(a) * width).toFixed(2)}px ${(Math.sin(a) * width).toFixed(2)}px 0 ${color}`);
  }
  parts.push('0 3px 8px rgba(0,0,0,.55)');
  return parts.join(',');
}

function applyStyle(s) {
  style = s;
  const set = (k, v) => root.style.setProperty(k, v);
  const fontStack = (name) => {
    if (name === "system-ui") return `system-ui, "PingFang SC", "Microsoft YaHei", sans-serif`;
    const family = String(name || "Microsoft YaHei").replace(/\\/g, "\\\\").replace(/"/g, "\\\"");
    return `"${family}", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`;
  };
  set('--font-a', fontStack(s.fontFamilyA || s.fontFamily));
  set('--font-b', fontStack(s.fontFamilyB || s.fontFamilyA || s.fontFamily));
  set('--weight', s.fontWeight);
  set('--size-a', `${s.sizeA}px`);
  set('--size-b', `${s.sizeB}px`);
  set('--color-a', s.colorA);
  set('--color-b', s.colorB);
  set('--shadow', strokeShadow(s.strokeWidth, s.strokeColor));
  set('--bg', s.bgOpacity > 0 ? rgba(s.bgColor, s.bgOpacity) : 'transparent');
  set('--max-lines', Math.max(1, s.maxLines));
  set('--max-width', `${s.maxWidthPct}%`);
  set('--offset', `${s.bottomOffset}px`);
  stage.classList.toggle('at-top', s.vPos === 'top');
  set('--align-items', { left: 'flex-start', right: 'flex-end' }[s.align] || 'center');
  set('--text-align', s.align);
  stage.classList.toggle('hide-a', !s.showA);
  stage.classList.toggle('hide-b', !s.showB);
  stage.classList.toggle('b-top', s.layout === 'b-top');

}


applyStyle(s);
}
