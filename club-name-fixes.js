/* Normaliza nomes de clubes sem remover ou recriar cartinhas. */
(() => {
  const aliases = new Map([
    ["CRISTAL PALACE", "CRYSTAL PALACE"],
    ["CRYSTAL PALACE FC", "CRYSTAL PALACE"],
    ["LAZIO", "LAZIO"],
    ["SS LAZIO", "LAZIO"],
    ["LAZIO FC", "LAZIO"],
    ["NAPOLI", "NAPOLI"],
    ["SSC NAPOLI", "NAPOLI"],
    ["NAPOLI FC", "NAPOLI"]
  ]);
  const normalize = value => String(value || "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ").trim().toUpperCase();

  // app.js atribui EMBEDDED_PLAYERS a players antes de seu primeiro await.
  if (typeof players !== "undefined" && Array.isArray(players)) {
    players.forEach(player => {
      const canonical = aliases.get(normalize(player.time));
      if (canonical) player.time = canonical;
    });
  }
})();