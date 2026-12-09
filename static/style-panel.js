import {t,applyI18n} from "./i18n.js";
import {applyCaptionStyle} from "./caption-style.js";
const fields=[
["fontFamily","Font family","text"],["fontWeight","Font weight","number",100,900,100],
["sizeA","Source size","number",12,160],["sizeB","Translation size","number",12,160],
["colorA","Source color","color"],["colorB","Translation color","color"],
["strokeWidth","Stroke width","number",0,8,0.5],["strokeColor","Stroke color","color"],
["bgColor","Background color","color"],["bgOpacity","Background opacity","number",0,1,0.05],
["maxLines","Maximum lines","number",1,10],["maxWidthPct","Maximum width (%)","number",10,100],
["bottomOffset","Edge offset (px)","number",0,1000],
["vPos","Vertical position",[["bottom","Bottom"],["top","Top"]]],
["align","Alignment",[["left","Left"],["center","Center"],["right","Right"]]],
["showA","Show source","checkbox"],["showB","Show translation","checkbox"],
["layout","Line order",[["a-top","Source first"],["b-top","Translation first"]]],
["historyLines","History sentences","number",0,5],["hideAfterSec","Hide after (seconds, 0 = never)","number",0,120]];
// Faces most users have on Windows (the desktop target), plus macOS/Linux and
// Japanese/Korean CJK faces. A value outside the list (an old free-text style,
// or a locally installed font) opens the custom input instead.
const FONT_FAMILIES=["system-ui","Microsoft YaHei","Microsoft YaHei UI","DengXian","SimHei","SimSun","KaiTi","FangSong","Microsoft JhengHei","PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Source Han Sans SC","WenQuanYi Micro Hei","Yu Gothic UI","Meiryo","MS Gothic","Hiragino Kaku Gothic ProN","Noto Sans JP","Segoe UI","Arial","Tahoma","Verdana","Georgia","Times New Roman","Trebuchet MS","Impact","Consolas","Courier New"];
const CUSTOM_FONT="__custom__";
const panel=document.getElementById("caption-style-fields"), preview=document.getElementById("style-preview"),status=document.getElementById("style-status");
const stack=document.getElementById("caption-stack");
let style,defaults,timer,queue=Promise.resolve();
const inputs=new Map();
let fontSelect,fontInput;
function buildFontField(row,label){
  const select=document.createElement("select");select.id=label.htmlFor;
  for(const name of FONT_FAMILIES){
    const o=document.createElement("option");o.value=name;
    if(name==="system-ui"){o.dataset.i18n="System default";o.textContent=t("System default");}
    else o.textContent=name;
    select.append(o);
  }
  const other=document.createElement("option");other.value=CUSTOM_FONT;other.dataset.i18n="Custom…";other.textContent=t("Custom…");select.append(other);
  const input=document.createElement("input");input.type="text";input.maxLength=100;input.hidden=true;
  input.placeholder=t("Font name");input.dataset.i18nPlaceholder="Font name";
  select.addEventListener("change",()=>{
    if(select.value===CUSTOM_FONT){input.hidden=false;input.focus();return;}
    input.hidden=true;input.value="";style.fontFamily=select.value;save();
  });
  // A custom name saves as typed; an empty box keeps the previous font.
  input.addEventListener("input",()=>{const name=input.value.trim();if(name){style.fontFamily=name;save();}});
  fontSelect=select;fontInput=input;row.append(select,input);
}
function syncFontField(){
  if(!fontSelect)return;
  const name=style.fontFamily||"";
  const custom=!FONT_FAMILIES.includes(name);
  fontSelect.value=custom?CUSTOM_FONT:name;
  fontInput.hidden=!custom;
  fontInput.value=custom?name:"";
}
function show(){
  applyCaptionStyle(document.documentElement,stack,style);
  // PiP copies the stylesheet; these inline variables travel with its content.
  window.dispatchEvent(new CustomEvent("captionsub-style", {detail:style}));
  preview.contentWindow?.postMessage({type:"caption-preview",payload:{style:{...style,hideAfterSec:0},segments:[{src:"CaptionSub · 实时字幕样式预览",dst:"Live captions by GrushTom"}],touched:Date.now()}},location.origin);
}
function save(){
  show();clearTimeout(timer);status.textContent="";
  timer=setTimeout(()=>{const value={...style};queue=queue.catch(()=>{}).then(async()=>{
    try{const r=await fetch("/api/overlay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({style:value})});if(!r.ok)throw Error();status.textContent=t("Saved");}catch{status.textContent=t("Save failed");}
  });},200);
}
function fill(){for(const [key,input] of inputs){if(input.type==="checkbox")input.checked=style[key];else input.value=style[key];}syncFontField();show();}
window.addEventListener("message",e=>{if(e.origin===location.origin && e.source===preview.contentWindow && e.data?.type==="caption-preview-ready" && style)show();});
try{
  const r=await fetch("/api/overlay");if(!r.ok)throw Error();const data=await r.json();style=data.style;defaults=data.defaults;
  document.getElementById("obs-url").value=new URL(data.path,location.href).href;
  for(const [key,label,kind,min,max,step] of fields){
    const row=document.createElement("div");row.className="row";
    const l=document.createElement("label");l.dataset.i18n=label;l.textContent=t(label);l.htmlFor=`style-${key}`;
    if(key==="fontFamily"){row.append(l);buildFontField(row,l);panel.append(row);continue;}
    const input=document.createElement(Array.isArray(kind)?"select":"input");input.id=l.htmlFor;
    if(Array.isArray(kind)){for(const [value,text] of kind){const o=document.createElement("option");o.value=value;o.dataset.i18n=text;o.textContent=t(text);input.append(o);}}
    else {input.type=kind;if(min!==undefined){input.min=min;input.max=max;input.step=step??1;}if(kind==="text")input.maxLength=100;}
    input.addEventListener("input",()=>{if(!input.checkValidity())return;style[key]=kind==="checkbox"?input.checked:kind==="number"?Number(input.value):input.value;save();});
    inputs.set(key,input);row.append(l,input);panel.append(row);
  }
  fill();applyI18n(panel);
}catch{status.textContent=t("Save failed");}
document.getElementById("obs-copy").onclick=async()=>{try{await navigator.clipboard.writeText(document.getElementById("obs-url").value);status.textContent=t("Copied");}catch{document.getElementById("obs-url").select();status.textContent=t("Select and copy the URL manually.");}};
document.getElementById("style-reset").onclick=()=>{if(!defaults)return;style={...defaults};fill();save();};
document.getElementById("clear").addEventListener("click",()=>fetch("/api/overlay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({clear:true})}).catch(()=>{status.textContent=t("Save failed");}));

new ResizeObserver(entries=>{preview.style.transform=`scale(${entries[0].contentRect.width/1920})`;}).observe(document.getElementById("style-preview-wrap"));
