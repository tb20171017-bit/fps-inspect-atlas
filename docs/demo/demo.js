(() => {
"use strict";
const $=id=>document.getElementById(id);
const v=[$("standard"),$("variant")], dur=[4.10,4.50], names=["标准检视","变体 2"], keys=["standard","variant"];
const range=$("progress"), play=$("play"), swap=$("swap"), speed=$("speed"), pair=$("pair"), info=$("info");
let order=[0,1], p=0, running=false, raf=0, sequence=0, loaded=false;
const clam=n=>Math.min(1,Math.max(0,n));
function stamp(){
 range.value=String(Math.round(p*1000));
 range.setAttribute("aria-valuetext",Math.round(p*100)+"%");
 $("percent").textContent=Math.round(p*100)+"%";
 keys.forEach((key,i)=>$("time-"+key).textContent=(p*dur[i]).toFixed(2)+" / "+dur[i].toFixed(2)+" 秒");
}
function park(pct){
 p=clam(pct);v.forEach((media,i)=>{const t=Math.min(media.duration,p*dur[i]);if(Number.isFinite(t)&&Math.abs(media.currentTime-t)>.00001)media.currentTime=t});stamp();
}
function pause(){
 sequence++;running=false;v.forEach(media=>media.pause());if(raf)clearTimeout(raf);raf=0;play.textContent=p>=1?"重播":"播放";
}
function tick(){
 if(!running)return;
 const [a,b]=order;
 if(v[a].ended){p=1;pause();park(1);return;}
 p=clam(v[a].currentTime/dur[a]);
 const target=p*dur[b];
 if(!v[b].seeking&&Math.abs(v[b].currentTime-target)>.085)v[b].currentTime=target;
 stamp();raf=setTimeout(tick,35);
}
async function go(){
 if(!loaded||running)return;
 if(p>=1)park(0);
 const [a,b]=order,rate=Number(speed.value),id=++sequence;
 v[a].playbackRate=rate;v[b].playbackRate=rate*dur[b]/dur[a];
 running=true;play.textContent="暂停";raf=setTimeout(tick,35);
 try{
  await Promise.all(v.map(media=>media.play()));
  if(id!==sequence)return;
 }catch{
  if(id===sequence){pause();info.textContent="播放未能开始，可先拖动进度条再试。";}
 }
}
function reorder(){
 for(let i=0;i<2;i++){
  const n=order[i],k=keys[n];pair.append($("panel-"+k));$("tag-"+k).textContent=(i===0?"A":"B")+" / "+names[n];
 }
}
range.addEventListener("input",()=>{const target=Number(range.value)/1000;pause();park(target);});
play.addEventListener("click",()=>{if(running){pause();park(p);}else go();});
swap.addEventListener("click",()=>{const resume=running;if(resume)pause();order.reverse();reorder();park(p);info.textContent="已互换 A/B，保留当前进度。";if(resume)go();});
speed.addEventListener("change",()=>{if(running){pause();park(p);go();}});
v.forEach(media=>{
 media.addEventListener("loadeddata",ready);
 media.addEventListener("error",()=>{pause();loaded=false;[range,play,swap].forEach(x=>x.disabled=true);info.textContent="片段未能载入，请重新打开演示。";});
});
function ready(){
 if(loaded||!v.every((media,i)=>media.readyState>=2&&Math.abs(media.duration-dur[i])<.075))return;
 loaded=true;[range,play,swap].forEach(x=>x.disabled=false);info.textContent="固定机位。可拖进度条，或用键盘方向键微调。";park(0);
}
ready();
})();
