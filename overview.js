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

  // Vitrine: últimas dez cartas adicionadas, da mais recente para a mais antiga.
  // Lamine Yamal usa a carta Showtime id 197, com a pose junto à bandeira de escanteio.
  const latestCards = [
    {nome:"TOM CAIRNEY", id:367, tipo:"DISTINGUIDO"},
    {nome:"RODRI", id:366, tipo:"POTW"},
    {nome:"JHON ARIAS", id:365, tipo:"POTM"},
    {nome:"GERARD PIQUE"},
    {nome:"NICOLAS JACKSON"},
    {nome:"MARK VAN BOMMEL"},
    {nome:"ALEXSANDRO"},
    {nome:"D. CALVERT LEWIN"},
    {nome:"AGUSTIN GIAY"},
    {nome:"WOJCIECH SZCZESNY"},
    {nome:"LAMINE YAMAL", id:197, tipo:"SHOWTIME"},
  ];
  function renderLatestCards() {
    if (typeof players === "undefined" || !Array.isArray(players)) return false;
    const grid = document.getElementById("featured-grid");
    if (!grid) return false;
    const latest = latestCards.map(item => players.find(player =>
      normalize(player.nome) === normalize(item.nome) &&
      (item.id == null || Number(player.id) === item.id) &&
      (!item.tipo || normalize(player.tipo) === normalize(item.tipo))
    )).filter(Boolean);
    if (latest.length) grid.innerHTML = latest.map(player => card(player, true)).join("");
    return latest.length === latestCards.length;
  }
  if (typeof renderFeatured === "function") {
    renderFeatured = function() { renderLatestCards(); };
  }
  let latestAttempts = 0;
  function waitForLatest() {
    if (renderLatestCards() || latestAttempts++ > 180) return;
    requestAnimationFrame(waitForLatest);
  }
  waitForLatest();
})();