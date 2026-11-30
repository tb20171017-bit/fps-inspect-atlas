(() => {
"use strict";
const $=id=>document.getElementById(id);
const open=$("load-demo"), close=$("close-demo"), host=$("demo-host"), toolbar=$("demo-toolbar"), status=$("demo-status"), placeholder=$("demo-placeholder");
open.hidden=false;
let frame;
open.addEventListener("click",()=>{
 if(frame)return;
 frame=document.createElement("iframe");
 frame.title="CS2 蝴蝶刀检视对比";
 frame.src=document.getElementById("standalone-link").getAttribute("href");
 frame.addEventListener("load",()=>{status.textContent="演示已打开。";},{once:true});
 open.setAttribute("aria-expanded","true");placeholder.hidden=true;host.hidden=false;toolbar.hidden=false;
 host.append(frame);frame.focus({preventScroll:true});
 $("viewer").scrollIntoView({block:"start"});
});
close.addEventListener("click",()=>{
 if(!frame)return;frame.remove();frame=null;host.hidden=true;toolbar.hidden=true;placeholder.hidden=false;
 open.setAttribute("aria-expanded","false");open.focus();status.textContent="演示已关闭。";
});
})();
