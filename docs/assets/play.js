(() => {
  "use strict";
  const status = document.getElementById("play-status");
  status.textContent = "正在载入图鉴。";
  window.AtlasViewer.mount(document.getElementById("play-host"), "./demo/index.html").then(({frame}) => {
    frame.addEventListener("load", () => { status.hidden = true; }, {once: true});
  }).catch(() => {
    status.textContent = "未能载入图鉴。请通过上方链接下载 HTML 后打开。";
  });
})();
