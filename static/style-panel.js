import {t,applyI18n} from "./i18n.js";
import {applyCaptionStyle} from "./caption-style.js";

const fields=[
  ["fontFamilyA","Main font","font"],["fontFamilyB","Translation font","font"],
  ["fontWeight","Font weight","number",100,900,100],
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
  ["historyLines","History sentences","number",0,5],
  ["hideAfterSec","Hide after (seconds, 0 = never)","number",0,120],
];

// Keep useful choices available in browsers without local font access.
const FALLBACK_FONTS=["system-ui","Microsoft YaHei","Microsoft YaHei UI","DengXian","SimHei","SimSun","KaiTi","FangSong","Microsoft JhengHei","PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Source Han Sans SC","WenQuanYi Micro Hei","Yu Gothic UI","Meiryo","MS Gothic","Hiragino Kaku Gothic ProN","Noto Sans JP","Segoe UI","Arial","Tahoma","Verdana","Georgia","Times New Roman","Trebuchet MS","Impact","Consolas","Courier New"];
const CUSTOM_FONT="__custom__";
const panel=document.getElementById("caption-style-fields");
const preview=document.getElementById("style-preview");
const status=document.getElementById("style-status");
const stack=document.getElementById("caption-stack");
let style,defaults,timer,queue=Promise.resolve();
let fontNames=[...FALLBACK_FONTS],fontQuery="";
const inputs=new Map(),fontPickers=[];

const fontSearchRow=document.createElement("div");
fontSearchRow.className="row font-search-row";
const fontSearchLabel=document.createElement("label");
fontSearchLabel.htmlFor="font-search";
fontSearchLabel.dataset.i18n="Search fonts";
fontSearchLabel.textContent=t("Search fonts");
const fontSearch=document.createElement("input");
fontSearch.id="font-search";
fontSearch.type="search";
fontSearch.placeholder=t("Search fonts");
fontSearch.dataset.i18nPlaceholder="Search fonts";
const fontLoad=document.createElement("button");
fontLoad.type="button";
fontLoad.dataset.i18n="Load installed fonts";
fontLoad.textContent=t("Load installed fonts");
fontSearchRow.append(fontSearchLabel,fontSearch,fontLoad);
panel.append(fontSearchRow);

function renderFontOptions(picker){
  const selected=style[picker.key]||"";
  const query=fontQuery.toLocaleLowerCase();
  const matching=fontNames.filter(name=>name.toLocaleLowerCase().includes(query));
  if(selected && !matching.includes(selected) && selected!=="system-ui")matching.unshift(selected);

  picker.select.replaceChildren();
  for(const name of matching){
    const option=document.createElement("option");
    option.value=name;
    if(name==="system-ui"){
      option.dataset.i18n="System default";
      option.textContent=t("System default");
    }else option.textContent=name;
    picker.select.append(option);
  }
  const customOption=document.createElement("option");
  customOption.value=CUSTOM_FONT;
  customOption.dataset.i18n="Custom…";
  customOption.textContent=t("Custom…");
  picker.select.append(customOption);

  const custom=!fontNames.includes(selected);
  picker.select.value=custom?CUSTOM_FONT:selected;
  picker.input.hidden=!custom;
  picker.input.value=custom?selected:"";
}

function syncFontFields(){
  for(const picker of fontPickers)renderFontOptions(picker);
}

function buildFontField(row,label,key){
  const controls=document.createElement("div");
  controls.className="font-picker";
  const select=document.createElement("select");
  select.id=label.htmlFor;
  const input=document.createElement("input");
  input.type="text";
  input.maxLength=100;
  input.hidden=true;
  input.placeholder=t("Font name");
  input.dataset.i18nPlaceholder="Font name";
  const picker={key,select,input};
  fontPickers.push(picker);
  renderFontOptions(picker);

  select.addEventListener("change",()=>{
    if(select.value===CUSTOM_FONT){input.hidden=false;input.focus();return;}
    input.hidden=true;
    input.value="";
    style[key]=select.value;
    save();
  });
  input.addEventListener("input",()=>{
    const name=input.value.trim();
    if(name){style[key]=name;save();}
  });
  controls.append(select,input);
  row.append(label,controls);
}

fontSearch.addEventListener("input",()=>{
  fontQuery=fontSearch.value.trim();
  syncFontFields();
});

fontLoad.addEventListener("click",async()=>{
  if(typeof window.queryLocalFonts!=="function"){
    status.textContent=t("This browser can't list installed fonts.");
    return;
  }
  fontLoad.disabled=true;
  status.textContent="";
  try{
    const faces=await window.queryLocalFonts();
    const unique=new Map();
    for(const face of faces){
      const name=face.family.trim();
      if(name && !unique.has(name.toLocaleLowerCase()))unique.set(name.toLocaleLowerCase(),name);
    }
    const installed=[...unique.values()].sort((a,b)=>a.localeCompare(b));
    fontNames=["system-ui",...installed.filter(name=>name.toLocaleLowerCase()!=="system-ui")];
    syncFontFields();
    status.textContent=t("Found {count} installed fonts.",{count:installed.length});
  }catch{
    status.textContent=t("Couldn't access installed fonts.");
  }finally{
    fontLoad.disabled=false;
  }
});

function show(){
  applyCaptionStyle(document.documentElement,stack,style);
  // PiP copies the stylesheet; these inline variables travel with its content.
  window.dispatchEvent(new CustomEvent("captionsub-style",{detail:style}));
  preview.contentWindow?.postMessage({type:"caption-preview",payload:{style:{...style,hideAfterSec:0},segments:[{src:"CaptionSub · 实时字幕样式预览",dst:"Live captions by GrushTom"}],touched:Date.now()}},location.origin);
}

function save(){
  show();
  clearTimeout(timer);
  status.textContent="";
  timer=setTimeout(()=>{
    const value={...style};
    queue=queue.catch(()=>{}).then(async()=>{
      try{
        const response=await fetch("/api/overlay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({style:value})});
        if(!response.ok)throw Error();
        status.textContent=t("Saved");
      }catch{
        status.textContent=t("Save failed");
      }
    });
  },200);
}

function fill(){
  for(const [key,input] of inputs){
    if(input.type==="checkbox")input.checked=style[key];
    else input.value=style[key];
  }
  syncFontFields();
  show();
}

window.addEventListener("message",event=>{
  if(event.origin===location.origin && event.source===preview.contentWindow && event.data?.type==="caption-preview-ready" && style)show();
});

try{
  const response=await fetch("/api/overlay");
  if(!response.ok)throw Error();
  const data=await response.json();
  style=data.style;
  defaults=data.defaults;
  document.getElementById("obs-url").value=new URL(data.path,location.href).href;
  for(const [key,label,kind,min,max,step] of fields){
    const row=document.createElement("div");
    row.className="row";
    const fieldLabel=document.createElement("label");
    fieldLabel.dataset.i18n=label;
    fieldLabel.textContent=t(label);
    fieldLabel.htmlFor=`style-${key}`;
    if(kind==="font"){
      buildFontField(row,fieldLabel,key);
      panel.append(row);
      continue;
    }
    const input=document.createElement(Array.isArray(kind)?"select":"input");
    input.id=fieldLabel.htmlFor;
    if(Array.isArray(kind)){
      for(const [value,text] of kind){
        const option=document.createElement("option");
        option.value=value;
        option.dataset.i18n=text;
        option.textContent=t(text);
        input.append(option);
      }
    }else{
      input.type=kind;
      if(min!==undefined){input.min=min;input.max=max;input.step=step??1;}
      if(kind==="text")input.maxLength=100;
    }
    input.addEventListener("input",()=>{
      if(!input.checkValidity())return;
      style[key]=kind==="checkbox"?input.checked:kind==="number"?Number(input.value):input.value;
      save();
    });
    inputs.set(key,input);
    row.append(fieldLabel,input);
    panel.append(row);
  }
  fill();
  applyI18n(panel);
}catch{
  status.textContent=t("Save failed");
}

document.getElementById("obs-copy").onclick=async()=>{
  try{
    await navigator.clipboard.writeText(document.getElementById("obs-url").value);
    status.textContent=t("Copied");
  }catch{
    document.getElementById("obs-url").select();
    status.textContent=t("Select and copy the URL manually.");
  }
};
document.getElementById("style-reset").onclick=()=>{
  if(!defaults)return;
  style={...defaults};
  fill();
  save();
};
document.getElementById("clear").addEventListener("click",()=>fetch("/api/overlay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({clear:true})}).catch(()=>{status.textContent=t("Save failed");}));

new ResizeObserver(entries=>{
  preview.style.transform=`scale(${entries[0].contentRect.width/1920})`;
}).observe(document.getElementById("style-preview-wrap"));
