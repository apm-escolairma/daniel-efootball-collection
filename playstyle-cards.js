/* Exibe os estilos de jogo nas cartinhas, no padrão da versão HTML 11. */
(function(){
  if (typeof card !== "function") return;

  const escapeHtml = value => String(value || "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[ch]);

  const originalCard = card;
  card = function(player, mini){
    let html = originalCard(player, mini);
    const tags = [];
    if (player.ofensivo) {
      tags.push('<span class="playstyle-chip offensive"><b>↑</b><span>'+escapeHtml(player.ofensivo)+'</span></span>');
    }
    if (player.defensivo) {
      tags.push('<span class="playstyle-chip defensive"><b>↓</b><span>'+escapeHtml(player.defensivo)+'</span></span>');
    }
    html = html.replace('<span class="rarity">', '<span class="rarity rarity-top">');
    const rarityStart = html.indexOf('<span class="rarity rarity-top">');
    if (rarityStart >= 0) {
      const rarityEnd = html.indexOf('</span>', rarityStart) + 7;
      const rarityMarkup = html.slice(rarityStart, rarityEnd);
      html = html.slice(0, rarityStart) + html.slice(rarityEnd);
      html = html.replace(/^(<article[^>]*>)/, '$1' + rarityMarkup);
    }
    if (mini || tags.length) {
      html = html.replace('</article>', '<div class="playstyle-row">'+tags.join('')+'</div></article>');
    }
    return html;
  };

  if (typeof playerDetail === "function") {
    const originalDetail = playerDetail;
    playerDetail = function(player){
      let html = originalDetail(player);
      if (player.ofensivo) {
        html = html.replace(/<br><b>Estilo ofensivo:<\/b> ([^<]*)/,
          '<br><span class="detail-playstyle offensive"><b>↑ Estilo ofensivo:</b> $1</span>');
      }
      if (player.defensivo) {
        html = html.replace(/<br><b>Estilo defensivo:<\/b> ([^<]*)/,
          '<br><span class="detail-playstyle defensive"><b>↓ Estilo defensivo:</b> $1</span>');
      }
      return html;
    };
  }

  const style = document.createElement("style");
  style.id = "playstyle-card-styles";
  style.textContent = `
    .mini-card{position:relative}
    .rarity-top{position:relative;top:auto;left:auto;transform:none;z-index:1;display:table;margin:0 auto 7px;padding:4px 9px;border-radius:20px;font-size:8px;line-height:1.1;font-weight:900;letter-spacing:.7px;white-space:nowrap;background:#071321c9;border:1px solid #ffffff66;color:#fff!important;text-shadow:0 1px 3px #0008;box-shadow:0 2px 8px #0005}
    .rarity-epico .rarity-top{background:#FFE34D;border-color:#fff1a6;color:#2b1a00!important;text-shadow:none}
    .rarity-showtime .rarity-top{background:#03264d;border-color:#20cfff;color:#f3fbff!important}
    .rarity-pot .rarity-top{background:#00351b;border-color:#39ff83;color:#f0fff5!important}
    .rarity-distinguido .rarity-top{background:#1b222a;border-color:#929da8;color:#f2f5f8!important}
    .playstyle-row{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px;margin:5px 0 2px;min-height:0}
    .playstyle-chip{display:inline-flex;align-items:center;justify-content:center;gap:3px;max-width:100%;padding:3px 5px;border-radius:5px;font-size:7px;line-height:1.15;font-weight:800;letter-spacing:.1px;white-space:normal;text-align:center}
    .playstyle-chip span{overflow-wrap:anywhere}
    .playstyle-chip.offensive,.detail-playstyle.offensive{color:#ff7777}
    .playstyle-chip.offensive{background:#7f202b55;border:1px solid #e34d5b99}
    .playstyle-chip.defensive,.detail-playstyle.defensive{color:#78caff}
    .playstyle-chip.defensive{background:#174d7955;border:1px solid #409fe899}
    .rarity-epico .playstyle-chip.offensive{color:#8b101b;background:#ffe8dfbb;border-color:#a32a32}
    .rarity-epico .playstyle-chip.defensive{color:#003d80;background:#e2efffbb;border-color:#145da0}
    .detail-playstyle{display:inline-block;font-size:inherit}
    .detail-playstyle b{font-weight:800}
    .player-card .playstyle-row{padding:0 1px}
    .mini-card .playstyle-chip{font-size:6.5px;padding:3px 4px}
  `;
  document.head.appendChild(style);
})();