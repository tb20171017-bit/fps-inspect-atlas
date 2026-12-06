(() => {
  "use strict";
  const host = document.getElementById("play-host");
  const status = document.getElementById("play-status");
  let pending, mounted;
  async function open() {
    if (pending) pending.abort();
    if (mounted) mounted.dispose();
    mounted = null;
    const controller = pending = new AbortController();
    status.hidden = false;
    status.textContent = "正在载入图鉴。";
    try {
      const result = await window.AtlasViewer.mount(host, "./demo/index.html", {
        signal: controller.signal,
        fragment: location.hash
      });
      if (controller.signal.aborted) { result.dispose(); return; }
      mounted = result;
      mounted.frame.addEventListener("load", () => { if (mounted === result) status.hidden = true; }, {once: true});
    } catch {
      if (!controller.signal.aborted) status.textContent = "未能载入图鉴。请通过上方链接下载 HTML 后打开。";
    } finally {
      if (pending === controller) pending = null;
    }
  }
  window.addEventListener("hashchange", open);
  open();
})();
