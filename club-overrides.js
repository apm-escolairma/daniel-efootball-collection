// Correção de escudos ingleses com recuperação de imagens que falharam no primeiro carregamento.
(() => {
  const badges = {
    "SEVILLA":243,"SEVILLA FC":243,
    "BOURNEMOUTH":349,"AFC BOURNEMOUTH":349,
    "CRYSTAL PALACE":384,
    "LEEDS":357,"LEEDS UNITED":357,
    "FULHAM":370,"BRENTFORD":337,
    "NOTTINGHAM FOREST":393,"NOTTINGHAM":393,"NOTTINGHAN FOREST":393,
    "EVERTON":368,
    "BRIGHTON":331,"BRIGHTON HOVE ALBION":331,
    "SUNDERLAND":366,
    "COVENTRY":388,"COVENTRY CITY":388,
    "NEWCASTLE":361,"NEWCASTLE UNITED":361
  };
  const urls = id => [
    `https://a.espncdn.com/i/teamlogos/soccer/500/${id}.png`,
    `https://secure.espn.com/combiner/i?img=/i/teamlogos/soccer/500/${id}.png`
  ];
  function apply(el, id, key) {
    const sources = key === "AVISPA FUKUOKA" ? ["https://logo-index.com/wp-content/uploads/2026/06/avispa-fukuoka.svg"] : urls(id);
    let attempt = 0;
    const showNext = () => {
      if (attempt >= sources.length) {
        el.style.display = "none";
        el.dataset.failed = "1";
        return;
      }
      el.style.display = "";
      el.dataset.failed = "0";
      el.onerror = showNext;
      el.src = sources[attempt++];
    };
    el.dataset.club = key;
    showNext();
  }
  const repair = () => {
    document.querySelectorAll(".club-unavailable[data-club], img[data-club]").forEach(el => {
      const key = el.dataset.club;
      const id = badges[key];
      if ((!id && key !== "AVISPA FUKUOKA") || el.dataset.repairing === "1") return;
      if (el.tagName === "IMG" && el.dataset.overrideReady === "1") return;
      el.dataset.repairing = "1";
      let img = el;
      if (el.tagName !== "IMG") {
        img = document.createElement("img");
        img.className = el.dataset.cls || "club-badge";
        img.alt = "Escudo de " + key;
        img.dataset.cls = img.className;
        el.replaceWith(img);
      }
      img.dataset.overrideReady = "1";
      apply(img, id, key);
      delete img.dataset.repairing;
    });
  };
  repair();
  new MutationObserver(repair).observe(document.documentElement, { childList: true, subtree: true });
})();
