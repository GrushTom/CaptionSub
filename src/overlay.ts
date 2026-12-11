// Read-only OBS stream. The capability token never authorizes API or ASR access.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, renameSync } from "node:fs";
import { join } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { ROOT, STATIC_DIR } from "./config.js";

function computeAssetVersion(): string {
  const hash = createHash("sha256");
  for (const name of ["overlay.html", "overlay.css", "caption-skins.css", "overlay.js", "caption-style.js"]) {
    try {
      hash.update(name);
      hash.update(readFileSync(join(STATIC_DIR, name)));
    } catch {
      /* ignore missing file in minimal test setups */
    }
  }
  return hash.digest("hex").slice(0, 12);
}
const assetVersion = computeAssetVersion();

const defaults = {mode:"classic",presetId:"classic",customCss:"",fontFamilyA:"Microsoft YaHei",fontFamilyB:"Microsoft YaHei",fontWeight:700,sizeA:36,sizeB:46,colorA:"#ffffff",colorB:"#ffe27a",strokeWidth:2,strokeColor:"#000000",bgColor:"#000000",bgOpacity:0.45,borderRadius:14,maxLines:2,maxWidthPct:90,bottomOffset:60,vPos:"bottom",align:"center",showA:true,showB:true,layout:"a-top",historyLines:0,hideAfterSec:8};
const presetIds = ["classic","clean","broadcast","cinema","terminal","comic-bubble","group-chat","first-snow","honey-pudding","mint-soda","moon-letter","sakura-story","starrail-protocol","strawberry-milk","custom"];
const bubblePresetIds = ["comic-bubble","group-chat","first-snow","honey-pudding","mint-soda","moon-letter","sakura-story","starrail-protocol","strawberry-milk"];
type Style = typeof defaults;
const ranges: Record<string, [number,number]> = {fontWeight:[100,900],sizeA:[12,160],sizeB:[12,160],strokeWidth:[0,8],bgOpacity:[0,1],borderRadius:[0,64],maxLines:[1,10],maxWidthPct:[10,100],bottomOffset:[0,1000],historyLines:[0,5],hideAfterSec:[0,120]};
function validate(raw: unknown): Style {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw Error("invalid style");
  const s = {...defaults};
  const legacyFont = (raw as Record<string, unknown>).fontFamily;
  if (legacyFont !== undefined) {
    if (typeof legacyFont !== "string" || legacyFont.length > 100 || /[\u0000-\u001f\u007f;{}<>]/.test(legacyFont)) throw Error("invalid font");
    s.fontFamilyA = legacyFont;
    s.fontFamilyB = legacyFont;
  }
  for (const [key,value] of Object.entries(raw)) {
    if (key === "fontFamily") continue;
    if (!(key in defaults)) throw Error("unknown style field");
    if (key in ranges) {const [min,max]=ranges[key]; if(typeof value!=="number" || !Number.isFinite(value) || value<min || value>max) throw Error("invalid number");}
    else if (key.startsWith("show")) {if(typeof value!=="boolean") throw Error("invalid visibility");}
    else if (["colorA","colorB","strokeColor","bgColor"].includes(key)) {if(typeof value!=="string" || !/^#[a-f0-9]{6}$/i.test(value)) throw Error("invalid color");}
    else if (key==="fontFamilyA" || key==="fontFamilyB") {if(typeof value!=="string" || value.length>100 || /[\u0000-\u001f\u007f;{}<>]/.test(value)) throw Error("invalid font");}
    else if (key==="customCss") {if(typeof value!=="string" || value.length>8000) throw Error("invalid custom CSS");}
    else if (key==="mode") {if(value!=="classic" && value!=="bubble") throw Error("invalid mode");}
    else if (key==="presetId") {if(typeof value!=="string" || !presetIds.includes(value)) throw Error("invalid preset");}
    else {const choices: Record<string,string[]>={vPos:["top","bottom"],align:["left","center","right"],layout:["a-top","b-top"]};if(!choices[key]?.includes(String(value))) throw Error("invalid option");}
    Object.assign(s,{[key]:value});
  }
  if(!("mode" in raw)) s.mode=bubblePresetIds.includes(s.presetId) ? "bubble" : "classic";
  return s;
}
const file=join(ROOT,"captionsub-overlay.json");
let style={...defaults}, token=randomBytes(32).toString("hex");
try {const saved=JSON.parse(readFileSync(file,"utf8"));style=validate(saved.style);if(/^[a-f0-9]{64}$/.test(saved.token)) token=saved.token;} catch {}
function save() {mkdirSync(ROOT,{recursive:true});writeFileSync(file+".tmp",JSON.stringify({style,token},null,2));renameSync(file+".tmp",file);}
save();
type Segment = {id:number,src:string,dst:string,rev:number,pending:string|null};
let segments: Segment[]=[], preview: {id:number,text:string,touched:number}|null=null, touched=0, generation=0, translate=true;
const clients=new Set<ServerResponse>();
const snapshot=()=>({style,segments,preview,touched,translate,assetVersion});
function send(res:ServerResponse) {if(res.writableLength>262144) {res.destroy();clients.delete(res);return;}res.write(`data: ${JSON.stringify(snapshot())}\n\n`);}
function broadcast(){for(const res of clients) send(res);}
function publish(e:Record<string,unknown>) {
  const type=e.type;
  if(type==="clear"){segments=[];preview=null;touched=0;broadcast();return;}
  if(type==="preview_clear"){
    if(preview?.id===e.sid){preview=null;broadcast();}
    return;
  }
  if(type==="transcript_preview"){
    if(typeof e.sid!=="number" || typeof e.text!=="string")return;
    const newestSegmentId=segments.at(-1)?.id ?? -1;
    if(e.sid<=newestSegmentId || (preview && e.sid<preview.id))return;
    preview={id:e.sid,text:e.text.slice(-16000),touched:Date.now()};broadcast();return;
  }
  if(!["transcript","transcript_replace","translation_revision","translation","translation_done","prev_revised"].includes(String(type)) || typeof e.sid!=="number") return;
  if((type==="transcript" || type==="transcript_replace") && preview && e.sid>=preview.id)preview=null;
  let s=segments.find(s=>s.id===e.sid);
  if(!s){if(type!=="transcript" && type!=="transcript_replace")return;s={id:e.sid,src:"",dst:"",rev:0,pending:null};segments.push(s);segments=segments.slice(-6);}
  const text=typeof e.text==="string"?e.text:"";
  if(type==="transcript")s.src+=text;
  if(type==="transcript_replace")s.src=text;
  if(type==="translation_revision" && Number(e.rev)>=s.rev){s.rev=Number(e.rev);s.pending=s.dst?"":null;}
  if(type==="translation" && (e.rev==null || e.rev===s.rev)){if(s.pending!==null)s.pending+=text;else s.dst+=text;}
  if(type==="translation_done" && (e.rev==null || e.rev===s.rev)){if(s.pending!==null && e.ok!==false)s.dst=s.pending;s.pending=null;}
  if(type==="prev_revised")s.dst=text;
  s.src=s.src.slice(-16000);s.dst=s.dst.slice(-16000);if(s.pending)s.pending=s.pending.slice(-16000);
  touched=Date.now();broadcast();
}
function json(res:ServerResponse,status:number,data:unknown){res.writeHead(status,{"Content-Type":"application/json","Cache-Control":"no-store"});res.end(JSON.stringify(data));}
export const overlay={
  // translateLine=false: the session has no translation; the client renders
  // one source line instead of an empty second line.
  session(translateLine=true){translate=translateLine;const mine=++generation;publish({type:"clear"});return (e:Record<string,unknown>)=>{if(mine===generation)publish(e);};},
  handle(req:IncomingMessage,res:ServerResponse,path:string):boolean {
    if(path==="/overlay/events" && req.method==="GET"){
      const got=Buffer.from(new URL(req.url!,"http://localhost").searchParams.get("token")??"");const want=Buffer.from(token);
      if(got.length!==want.length || !timingSafeEqual(got,want)){res.writeHead(403).end();return true;}
      res.writeHead(200,{"Content-Type":"text/event-stream","Cache-Control":"no-store","X-Accel-Buffering":"no"});clients.add(res);send(res);
      const heartbeat=setInterval(()=>res.write(": heartbeat\n\n"),15000);req.on("close",()=>{clearInterval(heartbeat);clients.delete(res);});return true;
    }
    if(path!=="/api/overlay")return false;
    if(req.method==="GET"){json(res,200,{style,defaults,path:`/static/overlay.html?v=${assetVersion}#${token}`});return true;}
    if(req.method!=="POST"){res.writeHead(405).end();return true;}
    if(!(req.headers["content-type"]??"").startsWith("application/json")){res.writeHead(415).end();return true;}
    let body="";req.on("data",chunk=>{body+=chunk;if(body.length>65536)req.destroy();});req.on("end",()=>{
      try{const data=JSON.parse(body);if(data.clear){publish({type:"clear"});}else{const next=validate(data.style);const prev=style;style=next;try{save();}catch(e){style=prev;throw e;}broadcast();}json(res,200,{style});}catch{json(res,400,{error:"Invalid style or settings could not be saved"});}
    });return true;
  }
};
