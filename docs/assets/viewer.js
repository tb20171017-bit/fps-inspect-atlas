(() => {
  "use strict";
  async function mount(host, source, {signal, fragment = ""} = {}) {
    const path = new URL(source, document.baseURI);
    let url = path.href;
    let object = null;
    if (path.protocol !== "file:") {
      if (path.origin !== location.origin) throw new Error("Unexpected demo origin");
      // A refreshed wrapper should not combine its current version badge with
      // an older standalone viewer still fresh in the browser cache.
      const release = window.ATLAS_RELEASE?.version;
      if (/^v\d+\.\d+\.\d+$/.test(release)) path.searchParams.set("v", release);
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
    // Pass only a versioned comparison fragment to the viewer. The fragment
    // is never part of the HTTP request; the viewer checks IDs and time bounds.
    const share = /^#e1=[a-z0-9]{1,18},[0-9],[a-z0-9]{1,18},[0-9],(?:0|[1-9][0-9]{0,3})$/.exec(fragment);
    frame.src = url + (share && share[0] === fragment ? fragment : "");
    host.replaceChildren(frame);
    return {frame, dispose() {frame.remove(); if (object) URL.revokeObjectURL(object);}};
  }
  window.AtlasViewer = Object.freeze({ mount });
})();
