/* Atualiza os contadores de raridade da Visão Geral usando a base real. */
(() => {
  const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();
  function update() {
    if (typeof players === "undefined" || !Array.isArray(players) || !players.length) return false;
    const stamp = document.getElementById("metric-total-stamp");
    if (stamp) stamp.textContent = players.length.toLocaleString("pt-BR");
    const counts = {epic:0,showtime:0,weekly:0,distinguished:0};
    players.forEach(player => {
      const type = normalize(player.tipo);
      if (type === "EPICO" || type === "EPIC") counts.epic++;
      else if (type === "SHOWTIME") counts.showtime++;
      else if (["POTW","POTD","POTS","POTM"].includes(type)) counts.weekly++;
      else if (type === "DISTINGUIDO" || type === "DISTINGUIDOS") counts.distinguished++;
    });
    Object.entries(counts).forEach(([key,value]) => {
      const el = document.querySelector('[data-overview-count="'+key+'"]');
      if (el) el.textContent = value.toLocaleString("pt-BR");
    });
    return true;
  }
  let attempts = 0;
  function waitForData() {
    if (update() || attempts++ > 180) return;
    requestAnimationFrame(waitForData);
  }
  waitForData();

  // Histórico inicial: ordem das cartas já adicionadas.
  const initial = [
    "MIKUNI KENNEDYEGBUS","TOM CAIRNEY","RODRI","JHON ARIAS",
    "GERARD PIQUE","NICOLAS JACKSON","MARK VAN BOMMEL",
    "ALEXSANDRO","D. CALVERT LEWIN","AGUSTIN GIAY"
  ];
  const normalizeName = normalize;
  const recent = [];
  const remember = p => {
    if (!p || !p.nome) return;
    const name = normalizeName(p.nome);
    const i = recent.indexOf(name);
    if (i !== -1) recent.splice(i,1);
    recent.unshift(name);
  };
  function renderLatestCards() {
    if (typeof players === "undefined" || !Array.isArray(players)) return;
    const grid = document.getElementById("featured-grid");
    if (!grid) return;
    const names = [...recent, ...initial.map(normalizeName)];
    const seen = new Set();
    const latest = [];
    for (const name of names) {
      if (seen.has(name)) continue;
      seen.add(name);
      const p = name === "RODRI" ? players.find(x => x.id === 366 && normalizeName(x.nome) === name) : players.find(x => normalizeName(x.nome) === name);
      if (p) latest.push(p);
      if (latest.length === 10) break;
    }
    if (latest.length) grid.innerHTML = latest.map(p => card(p,true)).join("");
  }
  // As inclusões incrementais usam players.push. Atualizações de cartas
  // existentes não alteram a ordem de entrada.
  if (typeof players !== "undefined" && Array.isArray(players)) {
    const originalPush = players.push;
    players.push = function(...items) {
      const result = originalPush.apply(this, items);
      items.forEach(remember);
      return result;
    };
  }
  if (typeof renderFeatured === "function") renderFeatured = renderLatestCards;
  renderLatestCards();
})();

// Escudo do Mikuni: ampliar apenas o símbolo do clube.
(() => {
 const style = document.createElement('style');
 style.textContent = '.player-card .club-badge[data-club="AVISPA FUKUOKA"],.mini-card .club-badge[data-club="AVISPA FUKUOKA"]{width:28px!important;height:28px!important;flex:0 0 28px!important;object-fit:contain}';
 document.head.appendChild(style);
})();
