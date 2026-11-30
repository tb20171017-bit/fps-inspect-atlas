(() => {
"use strict";
const $=id=>document.getElementById(id), catalog=window.ATLAS_CATALOG, info=$("info");
if(!Array.isArray(catalog)||!catalog.length){info.textContent="检视目录未能载入。";return;}
const byId=new Map(catalog.map(k=>[k.id,k]));
const control={a:$("knife-a"), b:$("knife-b"), va:$("clip-a"), vb:$("clip-b"), play:$("play"), compare:$("compare"), swap:$("swap"), speed:$("speed"), range:$("progress")};
const slots=[0,1].map(i=>({v:$("video-"+i), pane:$("pane-"+i), name:$("name-"+i), time:$("time-"+i), track:null}));
const first=byId.get("butterfly")||catalog[0];
const state={a:first.id,b:"",ai:first.clips[0].id,bi:(first.clips[1]||first.clips[0]).id,compare:true,p:0,order:[0,1],dual:false,running:false,timer:0,serial:0,ready:false};
const opts=k=>new Option(k.name,k.id);
function setOptions(el,options){el.options.length=0;for(const option of options)el.add(option);}
setOptions(control.a,catalog.map(opts));
setOptions(control.b,[new Option("跟随 A 刀型",""),...catalog.map(opts)]);
const choose=(item,id)=>item.clips.find(v=>v.id===id)||item.clips[0];
const clipDefault=k=>(k.clips[1]||k.clips[0]).id;
const clamp=n=>Math.max(0,Math.min(1,n));
const equal=(a,b)=>a&&b&&a.clip.file===b.clip.file;
const active=()=>state.dual?state.order:state.order.slice(0,1);
const mediaURL=file=>new URL("./media/"+file,document.baseURI).href;
function makeTracks(){
 const a=byId.get(state.a),b=byId.get(state.b)||a;
 const x={knife:a,clip:choose(a,state.ai)},y={knife:b,clip:choose(b,state.bi)};
 return [x,state.compare&&!equal(x,y)?y:null];
}
function dur(i){const s=slots[i];return Number.isFinite(s.v.duration)&&s.v.duration>0?s.v.duration:s.track.clip.seconds;}
function syncMenus(){
 const a=byId.get(state.a),b=byId.get(state.b)||a;
 control.a.value=state.a;control.b.value=state.b;
 setOptions(control.va,a.clips.map(v=>new Option(v.label,v.id)));control.va.value=choose(a,state.ai).id;
 setOptions(control.vb,b.clips.map(v=>new Option(v.label,v.id)));control.vb.value=choose(b,state.bi).id;
 control.va.disabled=a.clips.length===1;control.vb.disabled=b.clips.length===1;
 $("pick-b").hidden=!state.compare;
 control.compare.setAttribute("aria-pressed",String(state.compare));control.compare.textContent=state.compare?"关闭双画面":"并排对比";
}
function stamp(){
 const pct=Math.round(state.p*100)+"%";
 control.range.value=String(Math.round(state.p*1000));
 if(control.range.getAttribute("aria-valuetext")!==pct)control.range.setAttribute("aria-valuetext",pct);
 $("percent").textContent=pct;
 for(const i of active()){
  const s=slots[i];if(!s.track)continue;
  const total=dur(i),text=(state.p*total).toFixed(2)+" / "+total.toFixed(2)+" 秒";
  if(s.time.textContent!==text)s.time.textContent=text;
 }
}
function seekTo(p){
 state.p=clamp(p);
 if(state.ready)for(const i of active()){
  const m=slots[i].v,t=state.p*dur(i);
  if(Math.abs(t-m.currentTime)>.00005)m.currentTime=t;
 }
 stamp();
}
function pause(snapshot=false){
 if(snapshot&&state.running&&state.ready) {
  const i=state.order[0];state.p=clamp(slots[i].v.currentTime/dur(i));
 }
 state.serial++;state.running=false;if(state.timer)clearTimeout(state.timer);state.timer=0;
 for(const s of slots)s.v.pause();
 control.play.textContent=state.p>=1?"重播":"播放";
}
function check(){
 const used=active();
 if(!used.every(i=>{const s=slots[i];return s.track&&s.v.currentSrc===mediaURL(s.track.clip.file)&&s.v.readyState>=2;}))return;
 if(!used.every(i=>Math.abs(dur(i)-slots[i].track.clip.seconds)<.07)){error("片段时长与目录不符。请重新载入页面。");return;}
 if(!state.ready){
  state.ready=true;control.play.disabled=false;control.range.disabled=false;control.swap.disabled=!state.dual;
  seekTo(state.p);
  info.textContent=!state.dual&&state.compare?"两边是同一动作，合为一个画面。B 可选另一刀型或动作。":"固定机位。拖动进度条，或用方向键微调。";
 }
}
function error(msg){
 pause();state.ready=false;control.play.disabled=control.range.disabled=control.swap.disabled=true;info.textContent=msg;
}
function resetMedia(i,track){
 const s=slots[i],prior=s.track;
 s.track=track;
 if(!track){if(prior){s.v.removeAttribute("src");s.v.preload="none";s.v.load();}return;}
 if(!equal(prior,track)){
  s.v.preload="auto";s.v.src=mediaURL(track.clip.file);s.v.load();
 }
}
function apply(){
 pause(false);state.ready=false;control.play.disabled=control.range.disabled=control.swap.disabled=true;
 const [a,b]=makeTracks();
 const ai=slots.findIndex(s=>equal(s.track,a)),bi=b?slots.findIndex(s=>equal(s.track,b)):-1;
 const primary=ai>=0?ai:bi>=0?1-bi:state.order[0];state.order=[primary,1-primary];state.dual=!!b;
 const wanted=[a,b];
 info.textContent=b?"正在载入所选两段片段。":"正在载入所选片段。";
 wanted.forEach((track,j)=>{
  const i=state.order[j],s=slots[i],side=j===0?"A":"B";
  s.pane.style.order=String(j);s.pane.hidden=!track;
  s.name.textContent=track?side+" / "+track.knife.name+" · "+track.clip.label:side;
  s.v.setAttribute("aria-label",s.name.textContent);
  resetMedia(i,track);
 });
 syncMenus();stamp();check();
}
function tick(){
 if(!state.running)return;
 const [a,b]=state.order,main=slots[a].v;
 if(main.ended){state.p=1;pause();seekTo(1);return;}
 state.p=clamp(main.currentTime/dur(a));
 if(state.dual){const m=slots[b].v,t=state.p*dur(b);if(!m.seeking&&Math.abs(m.currentTime-t)>.085)m.currentTime=t;}
 stamp();state.timer=setTimeout(tick,35);
}
async function go(){
 if(!state.ready||state.running)return;
 if(state.p>=1)seekTo(0);
 const [a,b]=state.order,rate=Number(control.speed.value),id=++state.serial;
 slots[a].v.playbackRate=rate;
 if(state.dual)slots[b].v.playbackRate=rate*dur(b)/dur(a);
 state.running=true;control.play.textContent="暂停";state.timer=setTimeout(tick,35);
 try{await Promise.all(active().map(i=>slots[i].v.play()));}
 catch{if(id===state.serial){pause(true);info.textContent="播放未能开始，请拖动进度条后重试。";}}
}
control.a.addEventListener("change",()=>{state.a=control.a.value;const k=byId.get(state.a);state.ai=k.clips[0].id;if(!state.b)state.bi=clipDefault(k);state.p=0;apply();});
control.b.addEventListener("change",()=>{state.b=control.b.value;const k=byId.get(state.b)||byId.get(state.a);state.bi=state.b?k.clips[0].id:clipDefault(k);apply();});
control.va.addEventListener("change",()=>{state.ai=control.va.value;apply();});
control.vb.addEventListener("change",()=>{state.bi=control.vb.value;apply();});
control.compare.addEventListener("click",()=>{state.compare=!state.compare;apply();});
control.range.addEventListener("input",()=>{const target=Number(control.range.value)/1000;pause();seekTo(target);});
control.play.addEventListener("click",()=>{if(state.running){pause(true);seekTo(state.p);}else go();});
control.swap.addEventListener("click",()=>{
 if(!state.dual||!state.ready)return;
 const [a,b]=makeTracks(),resume=state.running;
 pause(true);
 state.a=b.knife.id;state.b=a.knife.id===b.knife.id?"":a.knife.id;
 state.ai=b.clip.id;state.bi=a.clip.id;apply();info.textContent="已互换 A/B，保留当前进度。";
 if(resume&&state.ready)go();
});
control.speed.addEventListener("change",()=>{if(state.running){pause(true);seekTo(state.p);go();}});
for(const s of slots){
 s.v.addEventListener("loadeddata",check);
 s.v.addEventListener("error",()=>{if(s.track&&(s.v.currentSrc===mediaURL(s.track.clip.file)||s.v.src===mediaURL(s.track.clip.file)))error("片段未能载入。请切换选择或重新打开。");});
}
apply();
})();
