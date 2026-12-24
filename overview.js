/* Atualiza os contadores de raridade da Visão Geral usando a base real. */
(() => {
  const normalize = value => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();
  function update() {
    if (typeof players === "undefined" || !Array.isArray(players) || !players.length) return false;
    const stamp = document.getElementById("metric-total-stamp");\n    if (stamp) stamp.textContent = players.length.toLocaleString("pt-BR");\n    const counts = {epic:0,showtime:0,weekly:0,distinguished:0};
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
})();