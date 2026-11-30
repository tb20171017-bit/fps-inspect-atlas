(() => {
  "use strict";
  async function mount(host, source, {signal} = {}) {
    const path = new URL(source, document.baseURI);
    let url = path.href;
    let object = null;
    if (path.protocol !== "file:") {
      if (path.origin !== location.origin) throw new Error("Unexpected demo origin");
      const response = await fetch(path, {credentials: "same-origin", redirect: "error", signal});
      if (!response.ok) throw new Error("Demo unavailable");
      const bytes = await response.arrayBuffer();
      if (signal && signal.aborted) throw signal.reason;
      object = URL.createObjectURL(new Blob([bytes], {type: "text/html;charset=windows-1252"}));
      url = object;
    }
    const frame = document.createElement("iframe");
    frame.title = "CS2 检视动作互动演示";
    frame.referrerPolicy = "no-referrer";
    frame.allowFullscreen = true;
    frame.allow = "fullscreen";
    frame.src = url;
    host.replaceChildren(frame);
    return {frame, dispose() {frame.remove(); if (object) URL.revokeObjectURL(object);}};
  }
  window.AtlasViewer = Object.freeze({ mount });
})();
