// Corrige escudos de clubes ingleses que não são encontrados pelo resolvedor automático.
(() => {
  const badges = {
    "BOURNEMOUTH":349,"AFC BOURNEMOUTH":349,
    "CRYSTAL PALACE":384,
    "LEEDS":357,"LEEDS UNITED":357,
    "FULHAM":370,"BRENTFORD":337,
    "NOTTINGHAM FOREST":393,"NOTTINGHAM":393,
    "EVERTON":368,
    "BRIGHTON":331,"BRIGHTON HOVE ALBION":331,
    "SUNDERLAND":366,
    "COVENTRY":388,"COVENTRY CITY":388,
    "NEWCASTLE":361,"NEWCASTLE UNITED":361
  };
  const repair = () => {
    document.querySelectorAll(".club-unavailable[data-club], img[data-club]").forEach(el => {
      const id = badges[el.dataset.club];
      if (!id) return;
      const src = `https://a.espncdn.com/i/teamlogos/soccer/500/${id}.png`;
      if (el.tagName === "IMG") {
        if (el.getAttribute("src") !== src) {
          el.onerror = () => { el.style.display = "none"; el.dataset.failed = "1"; };
          el.src = src;
        }
        return;
      }
      const img = document.createElement("img");
      img.className = el.dataset.cls || "club-badge";
      img.alt = "Escudo de " + el.dataset.club;
      img.dataset.club = el.dataset.club;
      img.dataset.cls = img.className;
      img.onerror = () => { img.style.display = "none"; img.dataset.failed = "1"; };
      img.src = src;
      el.replaceWith(img);
    });
  };
  repair();
  new MutationObserver(repair).observe(document.documentElement, { childList: true, subtree: true });
})();
