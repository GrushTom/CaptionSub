import {readFileSync} from 'node:fs';
import WebSocket from 'ws';
const wav=readFileSync('asr-smoke.wav');let pcm;
for(let at=12;at+8<wav.length;){let size=wav.readUInt32LE(at+4);if(wav.toString('ascii',at,at+4)==='data'){pcm=wav.subarray(at+8,at+8+size);break;}at+=8+size+(size%2);}
if(!pcm?.length)throw Error('No WAV audio');
const cfg=await (await fetch('http://127.0.0.1:1222/api/overlay')).json();
const controller=new AbortController();
const response=await fetch('http://127.0.0.1:1222/overlay/events?token='+cfg.path.split('#')[1],{signal:controller.signal});
let overlayText='';
const reading=(async()=>{const reader=response.body.getReader();let pending='';try{while(true){const r=await reader.read();if(r.done)break;pending+=new TextDecoder().decode(r.value);let i;while((i=pending.indexOf('\n\n'))>=0){const line=pending.slice(0,i);pending=pending.slice(i+2);if(line.startsWith('data: ')){const data=JSON.parse(line.slice(6));const text=data.segments.map(s=>s.src).join(' ');if(text)overlayText=text;}}}}catch{}})();
const ws=new WebSocket('ws://127.0.0.1:1222/ws');let text='',errors=[];
const timeout=setTimeout(()=>{console.error('ASR timeout',errors);process.exit(1);},60000);
ws.on('message',raw=>{const e=JSON.parse(raw);if(e.type==='transcript')text+=e.text;if(e.type==='transcript_replace')text=e.text;if(e.type==='error')errors.push(e.message);});
await new Promise(r=>ws.once('open',r));ws.send(JSON.stringify({type:'config',asr_backend:'qwen-small',translate_backend:'none',source_lang:'English',target_lang:'English',qwen_device:'cpu'}));
const audio=Buffer.concat([pcm,Buffer.alloc(16000*2*4)]);
for(let at=0;at<audio.length;at+=1280){ws.send(audio.subarray(at,at+1280));await new Promise(r=>setTimeout(r,40));}
for(let i=0;i<100 && !/caption/i.test(overlayText);i++)await new Promise(r=>setTimeout(r,200));
ws.close();controller.abort();await reading;clearTimeout(timeout);
console.log(JSON.stringify({transcript:text,obs:overlayText,errors}));
if(!/hello/i.test(overlayText)||errors.length)process.exitCode=1;
