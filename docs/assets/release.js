// Release metadata for the public CS2 interactive atlas. Update on a newly verified release.
window.ATLAS_RELEASE = Object.freeze({ version: "v1.9.0", date: "2026-12-12" });
document.querySelectorAll("[data-release-version]").forEach((el) => {
  el.textContent = "版本 " + window.ATLAS_RELEASE.version;
  el.hidden = false;
});
