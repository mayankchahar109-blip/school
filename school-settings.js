(() => {
  const s = window.SCHOOL_SETTINGS || {};
  const name = s.name || "YOUR SCHOOL NAME";
  document.querySelectorAll("[data-school-name]").forEach(el => el.textContent = name);
  document.querySelectorAll("[data-school-short]").forEach(el => el.textContent = s.shortName || name);
  document.title = name + " | School Website";
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = name + " — " + (s.address || "") + " — " + (s.classes || "");
  const addressEls = document.querySelectorAll("[data-school-address]");
  addressEls.forEach(el => el.textContent = s.address || "");
  const principalEls = document.querySelectorAll("[data-school-principal]");
  principalEls.forEach(el => el.textContent = s.principal || "");
  const phoneEls = document.querySelectorAll("[data-school-phone]");
  phoneEls.forEach(el => {
    el.textContent = s.phone || "";
    if (el.tagName === "A") el.href = "tel:" + (s.phone || "");
  });
  document.querySelectorAll("[data-footer-credit]").forEach(el => el.textContent = s.footerCredit || "");
})();