// Temporada das cartas Épicas, conforme a planilha.
(function(){
 const seasons={"27":"CHELSEA 06/07","66":"PORTUGAL 2026","74":"MILAN 91/92","88":"BRASIL 1997","92":"VILLAREAL 04/05","97":"REAL MADRID 19/20","98":"BARCELONA 05/06","100":"SENEGAL 2002","105":"FRANÇA 1992","154":"PORTO 17/18","219":"AT. MADRID 20/21","243":"HOLANDA 2010","256":"MAN. UTD 02/03","297":"BARCELONA 21/22","305":"SCHALKE 10/11","310":"INGLATERRA 2006","322":"MAN. UTD 01/02","328":"ARGENTINA 2018","334":"INGLATERRA 2006","350":"REAL MADRID 07/08","355":"BARCELONA 13/14","364":"MAN. UTD 07/08"};
 function label(p){return norm(p.tipo)==='epico' && seasons[p.id] ? '<small class="epic-season">'+esc(seasons[p.id])+'</small>' : '';}
 const originalCard=card;
 card=function(p,mini=false){const html=originalCard(p,mini);const tag=label(p);return tag?html.replace('</strong>','</strong>'+tag):html;};
 const originalDetail=playerDetail;
 playerDetail=function(p){const html=originalDetail(p);const tag=label(p);return tag?html.replace('</h2>','</h2>'+tag):html;};
 const style=document.createElement('style');style.textContent='.epic-season{display:block;font-size:8px;line-height:1.15;font-weight:700;opacity:1;margin:1px 0 4px;letter-spacing:0}.player-card.rarity-epico .epic-season,.mini-card.rarity-epico .epic-season{font-size:8px!important;font-weight:700!important}.player-card.rarity-epico .country-line,.mini-card.rarity-epico .country-line{font-size:8px}.player-card.rarity-epico .club-inline,.mini-card.rarity-epico .club-inline{font-size:8px}';document.head.appendChild(style);
})();
