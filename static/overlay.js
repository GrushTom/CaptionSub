import { applyCaptionStyle } from "./caption-style.js?v=2";
const stage=document.getElementById("stage");
const isPreview=location.search==="?preview";
let timer,seenAssetVersion=null;
function render(data) {
  if(!isPreview && typeof data.assetVersion==="string" && data.assetVersion) {
    // Reload automatically when the server's overlay assets change after an update.
    if(seenAssetVersion && seenAssetVersion!==data.assetVersion) { location.reload(); return; }
    seenAssetVersion=data.assetVersion;
  }
  clearTimeout(timer);
  stage.replaceChildren();
  // Transcript-only sessions have no translation: the live source is the
  // whole caption, and an empty .b line would only add a gap.
  const kinds=data.translate===false?["a"]:["a","b"];
  for(const s of data.segments.slice(-(1+Math.floor(data.style.historyLines)))) {
    const card=document.createElement("div");card.className="seg caption-card";
    const background=document.createElement("div");background.className="caption-skin-background";background.setAttribute("aria-hidden","true");card.append(background);
    for(const kind of kinds) {
      const line=document.createElement("div");
      const styleClass=kind==="a"?"caption-source":"caption-translation";
      line.className=`line ${kind} ${styleClass}`;
      const span=document.createElement("span");span.textContent=kind==="a"?s.src:s.dst;line.append(span);card.append(line);
    }
    stage.append(card);
  }
  const preview=data.style.showA && data.preview?.text?data.preview:null;
  if(preview) {
    const card=document.createElement("div");card.className="seg caption-card caption-preview";
    const background=document.createElement("div");background.className="caption-skin-background";background.setAttribute("aria-hidden","true");card.append(background);
    const line=document.createElement("div");line.className="line a caption-source";
    const span=document.createElement("span");span.textContent=preview.text;line.append(span);card.append(line);
    stage.append(card);
  }
  const hasCaption=data.segments.length>0 || preview!==null;
  applyCaptionStyle(document.documentElement,stage,data.style);
  const touched=preview?.touched??data.touched;
  const remaining=data.style.hideAfterSec*1000-(Date.now()-touched);
  stage.classList.toggle("hidden",!hasCaption || (data.style.hideAfterSec>0 && remaining<=0));
  if(data.style.hideAfterSec>0 && remaining>0)timer=setTimeout(()=>stage.classList.add("hidden"),remaining);
}
if(isPreview) {
  document.body.classList.add("preview");
  window.addEventListener("message",e=>{if(e.origin===location.origin && e.source===parent && e.data?.type==="caption-preview")render(e.data.payload);});
  parent.postMessage({type:"caption-preview-ready"},location.origin);
} else {
  const events=new EventSource(`/overlay/events?token=${encodeURIComponent(location.hash.slice(1))}`);
  events.onmessage=e=>{try{render(JSON.parse(e.data));}catch{}};
  events.onerror=()=>stage.classList.add("hidden");
}
