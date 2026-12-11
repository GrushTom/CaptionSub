import {t,applyI18n} from "./i18n.js";
import {applyCaptionStyle} from "./caption-style.js";

const fieldGroups=[
  {label:"Typography",fields:[
    ["fontFamilyA","Main font","font"],["fontFamilyB","Translation font","font"],
    ["fontWeight","Font weight","number",100,900,100],
    ["sizeA","Source size","number",12,160],["sizeB","Translation size","number",12,160],
  ]},
  {label:"Color and shape",fields:[
    ["colorA","Source color","color"],["colorB","Translation color","color"],
    ["strokeWidth","Stroke width","number",0,8,0.5],["strokeColor","Stroke color","color"],
    ["bgColor","Background color","color"],["bgOpacity","Background opacity","number",0,1,0.05],
    ["borderRadius","Corner radius (px)","number",0,64],
  ]},
  {label:"Placement and layout",fields:[
    ["maxLines","Maximum lines","number",1,10],["maxWidthPct","Maximum width (%)","number",10,100],
    ["bottomOffset","Edge offset (px)","number",0,1000],
    ["vPos","Vertical position",[["bottom","Bottom"],["top","Top"]]],
    ["align","Alignment",[["left","Left"],["center","Center"],["right","Right"]]],
    ["layout","Line order",[["a-top","Source first"],["b-top","Translation first"]]],
  ]},
  {label:"Visibility and timing",fields:[
    ["showA","Show source","checkbox"],["showB","Show translation","checkbox"],
    ["historyLines","History sentences","number",0,5],
    ["hideAfterSec","Hide after (seconds, 0 = never)","number",0,120],
  ]},
];

const modes=[
  {id:"classic",name:"Classic mode",description:"Text-only caption designs."},
  {id:"bubble",name:"Bubble mode",description:"Speech bubbles and illustrated caption panels."},
];

const presets=[
  {id:"classic",mode:"classic",name:"Classic outline",description:"High contrast with a familiar live-caption look.",values:{fontFamilyA:"Microsoft YaHei",fontFamilyB:"Microsoft YaHei",fontWeight:700,sizeA:36,sizeB:46,colorA:"#ffffff",colorB:"#ffe27a",strokeWidth:2,strokeColor:"#000000",bgColor:"#000000",bgOpacity:0.45,borderRadius:14}},
  {id:"clean",mode:"classic",name:"Clean",description:"Lightweight text with a soft, compact panel.",values:{fontFamilyA:"Microsoft YaHei",fontFamilyB:"Microsoft YaHei",fontWeight:600,sizeA:34,sizeB:42,colorA:"#ffffff",colorB:"#a7f3d0",strokeWidth:0.5,strokeColor:"#000000",bgColor:"#101820",bgOpacity:0.68,borderRadius:8}},
  {id:"broadcast",mode:"classic",name:"Broadcast",description:"Bold color and a clear rounded backdrop.",values:{fontFamilyA:"Microsoft YaHei",fontFamilyB:"Microsoft YaHei",fontWeight:800,sizeA:36,sizeB:44,colorA:"#ffffff",colorB:"#67e8f9",strokeWidth:1,strokeColor:"#07111d",bgColor:"#07111d",bgOpacity:0.86,borderRadius:20}},
  {id:"cinema",mode:"classic",name:"Cinema",description:"Warm subtitles with a crisp dark outline.",values:{fontFamilyA:"Microsoft YaHei",fontFamilyB:"Microsoft YaHei",fontWeight:700,sizeA:38,sizeB:46,colorA:"#fff7ed",colorB:"#fbbf75",strokeWidth:3,strokeColor:"#17110d",bgColor:"#000000",bgOpacity:0,borderRadius:2}},
  {id:"terminal",mode:"classic",name:"Terminal",description:"Square monospace lettering with a soft green glow.",cover:"static/skins/terminal/cover.png",values:{fontFamilyA:"Fusion Pixel 12px Mono zh-Hans",fontFamilyB:"Fusion Pixel 12px Mono zh-Hans",fontWeight:700,sizeA:40,sizeB:30,colorA:"#d8ffe8",colorB:"#d8ffe8",strokeWidth:0,strokeColor:"#07130f",bgColor:"#07130f",bgOpacity:0.92,borderRadius:8}},
  {id:"comic-bubble",mode:"bubble",name:"Comic Bubble",description:"The built-in white comic speech bubble.",cover:"static/skins/comic-bubble/cover.png",values:{fontFamilyA:"Microsoft YaHei",fontFamilyB:"Microsoft YaHei",fontWeight:900,sizeA:44,sizeB:32,colorA:"#000000",colorB:"#000000",strokeWidth:4.5,strokeColor:"#000000",bgColor:"#ffffff",bgOpacity:1,borderRadius:40}},
  {id:"group-chat",mode:"bubble",name:"Group Chat Bubble",description:"The pale blue chat bubble with a group avatar.",cover:"static/skins/group-chat/cover.png",values:{fontFamilyA:"Microsoft YaHei",fontFamilyB:"Microsoft YaHei",fontWeight:700,sizeA:44,sizeB:32,colorA:"#172b48",colorB:"#172b48",strokeWidth:0,strokeColor:"#172b48",bgColor:"#edf4ff",bgOpacity:1,borderRadius:22}},
  {id:"first-snow",mode:"bubble",name:"First Snow Letter",description:"An icy blue letter panel with soft snowy accents.",cover:"static/skins/first-snow/cover.webp",values:{fontFamilyA:"KN Maiyuan",fontFamilyB:"KN Maiyuan",fontWeight:700,sizeA:48,sizeB:34,colorA:"#253959",colorB:"#253959",strokeWidth:0,strokeColor:"#253959",bgColor:"#eff7ff",bgOpacity:1,borderRadius:18}},
  {id:"honey-pudding",mode:"bubble",name:"Honey Pudding",description:"A warm custard panel with caramel edging.",cover:"static/skins/honey-pudding/cover.webp",values:{fontFamilyA:"KaiTi",fontFamilyB:"KaiTi",fontWeight:700,sizeA:48,sizeB:34,colorA:"#6c351b",colorB:"#6c351b",strokeWidth:0,strokeColor:"#fff0f1",bgColor:"#fff0c7",bgOpacity:1,borderRadius:24}},
  {id:"mint-soda",mode:"bubble",name:"Mint Soda",description:"A fresh mint panel dotted with soda bubbles.",cover:"static/skins/mint-soda/cover.webp",values:{fontFamilyA:"Microsoft JhengHei",fontFamilyB:"Microsoft JhengHei",fontWeight:700,sizeA:48,sizeB:34,colorA:"#205847",colorB:"#205847",strokeWidth:0,strokeColor:"#fff0f1",bgColor:"#e5fbf2",bgOpacity:1,borderRadius:26}},
  {id:"moon-letter",mode:"bubble",name:"Moonlit Letter",description:"A midnight blue letter panel with a golden moon.",cover:"static/skins/moon-letter/cover.webp",values:{fontFamilyA:"SimSun",fontFamilyB:"SimSun",fontWeight:700,sizeA:48,sizeB:34,colorA:"#f7e6bf",colorB:"#f7e6bf",strokeWidth:0,strokeColor:"#fff0f1",bgColor:"#182642",bgOpacity:1,borderRadius:12}},
  {id:"sakura-story",mode:"bubble",name:"Sakura Story",description:"A soft pink panel with falling cherry blossoms.",cover:"static/skins/sakura-story/cover.webp",values:{fontFamilyA:"KN Maiyuan",fontFamilyB:"KN Maiyuan",fontWeight:700,sizeA:48,sizeB:34,colorA:"#662847",colorB:"#662847",strokeWidth:0,strokeColor:"#662847",bgColor:"#fff0f6",bgOpacity:1,borderRadius:28}},
  {id:"starrail-protocol",mode:"bubble",name:"Starrail Protocol",description:"A deep-space panel traced with signal lines.",cover:"static/skins/starrail-protocol/cover.webp",values:{fontFamilyA:"KN Maiyuan",fontFamilyB:"KN Maiyuan",fontWeight:700,sizeA:48,sizeB:34,colorA:"#e7f3ff",colorB:"#e7f3ff",strokeWidth:0,strokeColor:"#151532",bgColor:"#151532",bgOpacity:1,borderRadius:8}},
  {id:"strawberry-milk",mode:"bubble",name:"Strawberry Cream",description:"A creamy pink panel with a soft berry edge.",cover:"static/skins/strawberry-milk/cover.webp",values:{fontFamilyA:"KN Maiyuan",fontFamilyB:"KN Maiyuan",fontWeight:700,sizeA:48,sizeB:34,colorA:"#69283d",colorB:"#69283d",strokeWidth:0,strokeColor:"#fff0f1",bgColor:"#fff1f3",bgOpacity:1,borderRadius:24}},
];

const BUNDLED_FONTS=["KN Maiyuan","Fusion Pixel 12px Mono zh-Hans"];
const FALLBACK_FONTS=["system-ui",...BUNDLED_FONTS,"Microsoft YaHei","Microsoft YaHei UI","DengXian","SimHei","SimSun","KaiTi","FangSong","Microsoft JhengHei","PingFang SC","Hiragino Sans GB","Noto Sans CJK SC","Source Han Sans SC","WenQuanYi Micro Hei","Yu Gothic UI","Meiryo","MS Gothic","Hiragino Kaku Gothic ProN","Noto Sans JP","Segoe UI","Arial","Tahoma","Verdana","Georgia","Times New Roman","Trebuchet MS","Impact","Consolas","Courier New"];
const CUSTOM_FONT="__custom__";
const panel=document.getElementById("caption-style-fields");
const presetPanel=document.getElementById("caption-style-presets");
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

const cssDetails=document.createElement("details");
cssDetails.className="style-css-editor span2";
const cssSummary=document.createElement("summary");
cssSummary.dataset.i18n="Custom CSS";
cssSummary.textContent=t("Custom CSS");
const cssHelp=document.createElement("p");
cssHelp.className="hint";
cssHelp.dataset.i18n="CSS selectors are shared by the main captions, preview, pop-out and OBS. Use .caption-card, .caption-card .caption-source and .caption-card .caption-translation.";
cssHelp.textContent=t(cssHelp.dataset.i18n);
const cssExample=document.createElement("pre");
cssExample.textContent=".caption-card { border-radius: 0; }\n.caption-card .caption-source { letter-spacing: .02em; }";
const cssInput=document.createElement("textarea");
cssInput.id="custom-caption-css";
cssInput.rows=12;
cssInput.maxLength=8000;
cssInput.spellcheck=false;
cssInput.placeholder=".caption-card {\n  border-radius: 0;\n}\n\n.caption-translation {\n  letter-spacing: 0.02em;\n}";
cssInput.dataset.i18nAriaLabel="Custom caption CSS";
cssDetails.append(cssSummary,cssHelp,cssExample,cssInput);

function renderFontOptions(picker){
  const selected=style[picker.key]||"";
  const query=fontQuery.toLocaleLowerCase();
  const matching=fontNames.filter(name=>name.toLocaleLowerCase().includes(query));
  if(selected&&!matching.includes(selected)&&selected!=="system-ui")matching.unshift(selected);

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

function renderPresets(){
  const heading=document.createElement("div");
  heading.className="style-section-heading";
  const title=document.createElement("h3");
  title.dataset.i18n="Style presets";
  title.textContent=t("Style presets");
  heading.append(title);
  const modeTabs=document.createElement("div");
  modeTabs.className="style-mode-tabs";
  modeTabs.setAttribute("role","group");
  modeTabs.dataset.i18nAriaLabel="Style mode";
  modeTabs.setAttribute("aria-label",t("Style mode"));
  for(const mode of modes){
    const button=document.createElement("button");
    button.type="button";
    const label=document.createElement("strong");
    label.dataset.i18n=mode.name;
    label.textContent=t(mode.name);
    const description=document.createElement("small");
    description.dataset.i18n=mode.description;
    description.textContent=t(mode.description);
    button.append(label,description);
    button.classList.toggle("active",style.mode===mode.id);
    button.setAttribute("aria-pressed",String(style.mode===mode.id));
    button.addEventListener("click",()=>selectMode(mode.id));
    modeTabs.append(button);
  }
  const grid=document.createElement("div");
  grid.className="style-preset-grid";

  for(const preset of presets.filter(item=>item.mode===style.mode)){
    const button=document.createElement("button");
    button.type="button";
    button.className=`style-preset-card sample-${preset.id}`;
    button.classList.toggle("active",style.presetId===preset.id);
    button.setAttribute("aria-pressed",String(style.presetId===preset.id));
    const sample=document.createElement("span");
    sample.className="preset-sample";
    if(preset.cover){
      sample.classList.add("has-cover");
      const img=document.createElement("img");
      img.className="preset-cover";
      img.src=preset.cover;
      img.alt="";
      img.draggable=false;
      sample.append(img);
    }else{
      const source=document.createElement("span");
      source.className="caption-source";
      source.dataset.i18n="A live caption";
      source.textContent=t("A live caption");
      const translation=document.createElement("span");
      translation.className="caption-translation";
      translation.dataset.i18n="Translation sample";
      translation.textContent=t("Translation sample");
      sample.append(source,translation);
    }
    const name=document.createElement("strong");
    name.dataset.i18n=preset.name;
    name.textContent=t(preset.name);
    const description=document.createElement("span");
    description.className="preset-description";
    description.dataset.i18n=preset.description;
    description.textContent=t(preset.description);
    button.append(sample,name,description);
    button.addEventListener("click",()=>{
      selectPreset(preset);
    });
    grid.append(button);
  }
  presetPanel.replaceChildren(heading,modeTabs,grid);
}

function selectPreset(preset){
  style={...style,...preset.values,mode:preset.mode,presetId:preset.id};
  renderPresets();
  fill();
  save();
}

function selectMode(modeId){
  if(style.mode===modeId)return;
  const firstPreset=presets.find(preset=>preset.mode===modeId);
  if(firstPreset)selectPreset(firstPreset);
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
    style[key]=name;
    save();
  });
  controls.append(select,input);
  row.append(label,controls);
}

function buildField(row,[key,label,kind,min,max,step]){
  const fieldLabel=document.createElement("label");
  fieldLabel.dataset.i18n=label;
  fieldLabel.textContent=t(label);
  fieldLabel.htmlFor=`style-${key}`;
  if(kind==="font"){
    buildFontField(row,fieldLabel,key);
    return;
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
  }
  input.addEventListener("input",()=>{
    if(!input.checkValidity())return;
    style[key]=kind==="checkbox"?input.checked:kind==="number"?Number(input.value):input.value;
    save();
  });
  inputs.set(key,input);
  row.append(fieldLabel,input);
}

function buildFields(){
  for(const [index,group] of fieldGroups.entries()){
    const section=document.createElement("section");
    section.className="style-group";
    const heading=document.createElement("h3");
    heading.dataset.i18n=group.label;
    heading.textContent=t(group.label);
    section.append(heading);
    const grid=document.createElement("div");
    grid.className="style-field-grid";
    if(index===0)grid.append(fontSearchRow);
    for(const field of group.fields){
      const row=document.createElement("div");
      row.className="style-field";
      buildField(row,field);
      grid.append(row);
    }
    section.append(grid);
    panel.append(section);
  }
  inputs.set("customCss",cssInput);
  panel.append(cssDetails);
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
      if(name&&!unique.has(name.toLocaleLowerCase()))unique.set(name.toLocaleLowerCase(),name);
    }
    const installed=[...unique.values()].sort((a,b)=>a.localeCompare(b));
    const bundledLower=new Set(BUNDLED_FONTS.map(name=>name.toLocaleLowerCase()));
    fontNames=["system-ui",...BUNDLED_FONTS,...installed.filter(name=>{const low=name.toLocaleLowerCase();return low!=="system-ui"&&!bundledLower.has(low);})];
    syncFontFields();
    status.textContent=t("Found {count} installed fonts.",{count:installed.length});
  }catch{
    status.textContent=t("Couldn't access installed fonts.");
  }finally{
    fontLoad.disabled=false;
  }
});

cssInput.addEventListener("input",()=>{
  style.customCss=cssInput.value;
  save();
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
    else input.value=style[key]??"";
  }
  syncFontFields();
  show();
}

window.addEventListener("message",event=>{
  if(event.origin===location.origin&&event.source===preview.contentWindow&&event.data?.type==="caption-preview-ready"&&style)show();
});

try{
  const response=await fetch("/api/overlay");
  if(!response.ok)throw Error();
  const data=await response.json();
  style=data.style;
  style.mode ||= "classic";
  if(style.presetId==="custom")style.presetId="classic";
  defaults=data.defaults;
  document.getElementById("obs-url").value=new URL(data.path,location.href).href;
  buildFields();
  renderPresets();
  fill();
  applyI18n(panel);
  applyI18n(presetPanel);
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
  renderPresets();
  fill();
  save();
};
document.getElementById("clear").addEventListener("click",()=>fetch("/api/overlay",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({clear:true})}).catch(()=>{status.textContent=t("Save failed");}));

new ResizeObserver(entries=>{
  preview.style.transform=`scale(${entries[0].contentRect.width/1920})`;
}).observe(document.getElementById("style-preview-wrap"));
