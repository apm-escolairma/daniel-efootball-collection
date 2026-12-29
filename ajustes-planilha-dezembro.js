// Ajustes da planilha de 29/12/2026
(function(){
 const mikuni={"nome":"MIKUNI KENNEDYEGBUS","posicao":"ZAGUEIRO","pais":"JAPÃO","time":"AVISPA FUKUOKA","tipo":"POTM","liga":"JAPONESA","ofensivo":"ATACANTE SURPRESA","defensivo":"","id":366,"img":"./mikuni-original.png"};
 function apply(){
  if(typeof players==='undefined'||!players.length||typeof renderCollection!=='function'){setTimeout(apply,100);return;}
  const old=players.find(p=>p.id===80&&p.nome==='DAYOT UPAMECANO');
  if(old){old.time='SEM CLUBE';old.liga='SEM LIGA';}
  const existing=players.find(p=>p.nome==='MIKUNI KENNEDYEGBUS');
  if(existing)Object.assign(existing,mikuni);else players.push(mikuni);
  if(typeof fillFilters==='function')fillFilters();
  if(typeof updateMetrics==='function')updateMetrics();
  if(typeof renderFeatured==='function')renderFeatured();
  renderCollection();
  if(typeof renderSquad==='function')renderSquad();
 }
 const style=document.createElement('style');style.textContent='.epic-season{font-size:0.64rem!important;text-align:center!important;line-height:1.2!important;margin:2px 0 4px!important;display:block!important}';document.head.appendChild(style);
 setTimeout(apply,100);
})();