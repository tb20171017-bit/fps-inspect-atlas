(() => {
  "use strict";
  const byId = (id) => document.getElementById(id);
  const load = byId("load-demo");
  const close = byId("close-demo");
  const host = byId("demo-host");
  const placeholder = byId("demo-placeholder");
  const toolbar = byId("demo-toolbar");
  const status = byId("demo-status");
  const error = byId("demo-error");
  const date = window.ATLAS_RELEASE && window.ATLAS_RELEASE.date;
  if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
    document.querySelectorAll("[data-release-date]").forEach((el) => { el.textContent = date; });
  }
  load.hidden = false;
  let mounted = null;
  let pending = null;
  load.addEventListener("click", async () => {
    if (mounted || pending) return;
    error.hidden = true;
    const controller = pending = new AbortController();
    status.textContent = "正在载入互动演示。";
    placeholder.hidden = true;
    host.hidden = false;
    toolbar.hidden = false;
    load.setAttribute("aria-expanded", "true");
    close.focus({preventScroll: true});
    byId("viewer").scrollIntoView({block: "start"});
    try {
      const result = await window.AtlasViewer.mount(host, "./demo/index.html", {signal: controller.signal});
      if (controller.signal.aborted) { result.dispose(); return; }
      mounted = result;
      mounted.frame.addEventListener("load", () => {
        status.textContent = "演示页面已打开。";
      }, {once: true});
      if (document.activeElement === close) mounted.frame.focus({preventScroll: true});
    } catch {
      if (!controller.signal.aborted) {
        hide();
        error.hidden = false;
        status.textContent = "未能载入演示。";
      }
    } finally {
      if (pending === controller) pending = null;
    }
  });
  function hide() {
    if (pending) pending.abort();
    pending = null;
    if (mounted) mounted.dispose();
    mounted = null;
    host.hidden = true;
    toolbar.hidden = true;
    placeholder.hidden = false;
    load.setAttribute("aria-expanded", "false");
    load.focus();
  }
  close.addEventListener("click", () => {
    hide();
    status.textContent = "互动演示已关闭。";
  });
})();
