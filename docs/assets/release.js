// Release metadata for the public CS2 interactive atlas. Update on a newly verified release.
window.ATLAS_RELEASE = Object.freeze({ version: "v1.1.1", date: "2026-12-01" });
document.querySelectorAll("[data-release-version]").forEach((el) => {
  el.textContent = "版本 " + window.ATLAS_RELEASE.version;
  el.hidden = false;
});
